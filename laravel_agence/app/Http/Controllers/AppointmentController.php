<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AppointmentController extends Controller
{
    // ===================== CREATE RDV (NO EMAIL) =====================
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'prenom' => 'required|string|max:100',
            'nom' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'telephone' => 'required|string|max:20',
            'date' => 'required|date|after_or_equal:today',
            'heure' => 'required|date_format:H:i',
            'meeting_link' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 400);
        }

        $exists = Appointment::where('date', $request->date)
            ->where('heure', $request->heure)
            ->whereIn('status', ['pending', 'confirmed'])
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'Ce créneau est déjà pris'
            ], 409);
        }

        $appointment = Appointment::create([
            'prenom' => $request->prenom,
            'nom' => $request->nom,
            'email' => $request->email,
            'telephone' => $request->telephone,
            'date' => $request->date,
            'heure' => $request->heure,
            'meeting_link' => $request->meeting_link ?? 'https://meet.google.com/fso-tseb-oed',
            'confirmation_token' => Str::random(60),
            'status' => 'pending', // 👈 toujours pending
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Rendez-vous créé (en attente de confirmation)',
            'data' => $appointment
        ], 201);
    }

    // ===================== LIST RDV =====================
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Appointment::orderBy('date')->orderBy('heure')->get()
        ]);
    }

    // ===================== UPDATE RDV =====================
    public function update(Request $request, $id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json([
                'success' => false,
                'message' => 'Rendez-vous non trouvé'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'nullable|in:pending,confirmed,cancelled',
            'meeting_link' => 'nullable|url',
            'prenom' => 'nullable|string|max:100',
            'nom' => 'nullable|string|max:100',
            'email' => 'nullable|email|max:150',
            'telephone' => 'nullable|string|max:20',
            'date' => 'nullable|date',
            'heure' => 'nullable|date_format:H:i',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 400);
        }

        // 👇 stock ancien status
        $oldStatus = $appointment->status;

        $appointment->update($request->only([
            'status','meeting_link','prenom','nom','email','telephone','date','heure'
        ]));

        // ✅ envoyer email UNE SEULE FOIS
        if ($oldStatus !== 'confirmed' && $appointment->status === 'confirmed') {
            $this->sendConfirmationEmail($appointment);
        }

        return response()->json([
            'success' => true,
            'message' => 'Rendez-vous mis à jour',
            'data' => $appointment
        ]);
    }

    // ===================== DELETE RDV =====================
    public function destroy($id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json([
                'success' => false,
                'message' => 'Rendez-vous non trouvé'
            ], 404);
        }

        $appointment->delete();

        return response()->json([
            'success' => true,
            'message' => 'Rendez-vous supprimé'
        ]);
    }

    // ===================== AVAILABLE SLOTS =====================
    public function availableSlots(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'date' => 'required|date|after_or_equal:today'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 400);
        }

        $workingHours = [
            '09:00','09:30','10:00','10:30','11:00','11:30',
            '14:00','14:30','15:00','15:30','16:00','16:30',
            '17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00'
        ];

        $booked = Appointment::where('date', $request->date)
            ->whereIn('status', ['pending', 'confirmed'])
            ->pluck('heure')
            ->toArray();

        return response()->json([
            'success' => true,
            'available_slots' => array_values(array_diff($workingHours, $booked))
        ]);
    }

    // ===================== SEND EMAIL =====================
    private function sendConfirmationEmail(Appointment $appointment)
    {
        Mail::raw(
            "Bonjour {$appointment->prenom},

Votre rendez-vous est confirmé ✅

Date : {$appointment->date}
Heure : {$appointment->heure}

Lien Google Meet :
{$appointment->meeting_link}

Cordialement,
M3akCoder",
            function ($mail) use ($appointment) {
                $mail->to($appointment->email)
                     ->subject('Confirmation de votre rendez-vous');
            }
        );
    }
}
