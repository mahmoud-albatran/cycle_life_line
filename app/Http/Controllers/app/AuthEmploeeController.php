<?php

namespace App\Http\Controllers\app;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Notifications\LoginNeedsVerfication;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

class AuthEmploeeController extends Controller
{
    //


    public function index(Request $request){
        return $request->user()->tokens;
    }


    public function login(Request $request){

        // validate the email

        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = Employee::where('email', $request->email)->first();

        if($user){
            if(Hash::check($request->password, $user->password)){

                $user->notify(new LoginNeedsVerfication());
                return response()->json(['message' => 'تم إرسال رمز التحقق عبر البريدك الشخصي .']);

            }else{
                return response()->json(['message' => 'كلمة المرور غير صحيحه'], 401);
            }
        }else{
            return response()->json(['message' => 'لا يوجد مستخدم بهذا البيانات'], 401);
        }





        // return back a response

        return response()->json(['message' => 'تم إرسال رمز التحقق عبر البريدك الشخصي .']);

    }


    public function verifiy(Request $request){

        // validate the incoming request
        $request->validate([
            'email' => 'required|email',
            'login_code' => 'required| numeric| between:111111,999999'
        ]);


        // find the user
        $user = Employee::where('email', $request->email)->where('login_code', $request->login_code)->first();

        // is the code provided the same one saved?
        // if so, return back an auth token
        if($user){
            $user->update([
                'login_code' => null,
                'email_verified_at' => Carbon::now()
            ]);
            return $user->createToken($request->email)->plainTextToken;
        }


        // if not, return back a message
        return response()->json(['message' => 'Invalid verification code.'], 401);
    }




    public function updateprofile(Request $request){
        $request->validate([
            'name' => ['required'],
            'email' => ['required'],
            'phone_number' => ['required'],
        ]);

        $user = Auth::user();
        $data = $request->all();

        $user->update($data);
        return response()->json([
            'message' => 'تم تعديل الملف الشخصي بنجاح',
            'user' => $user,
        ], 201);

    }






     public function updatephoto(Request $request){

        $request->validate([
            'profile_photo_path' => ['required']
        ]);

        $user = Auth::user();
        $data = $request->all();


        if($request->hasFile('profile_photo_path')){

            //
            $profile = $request->file('profile_photo_path');
            $uniqueNameprofile = time(). '-'. Str::random(10). '-'. $profile->getClientOriginalExtension();

            $profile->move('storage/clients/profile', $uniqueNameprofile);
            $data['profile_photo_path'] = 'clients/profile/'. $uniqueNameprofile;


            $user->update($data);

            return response()->json([
                'message' => 'تم تعديل صورة الملف الشخصي بنجاح',
                'user' => $user,
            ], 201);
        }
    }






        public function destroy(Request $request){

        // $user = Auth::guard('sanctum')->user();

        // logout from current device
        // $user->currentAccessToken()->delete();
        //logout from single device
        // $user->tokens()->findOrFail($id)->delete();

        // logout from all devices!
        // $user->tokens()->delete();

        $request->user()->currentAccessToken()->delete();


        return response()->json([
            'message' => 'تم تسجيل الخروح',
        ]);
    }











    // notifications /////////////////////////



    public function notifies(){
        $user = Auth::user();
        $notifications =  Auth::user()->notifications()->paginate();

        return response()->json([
            'notifications' => $notifications,
        ], 201);

    }


    public function notificationsread(){
        $user = Auth::user();
        $user->notifications()->unread()->update([
            'read_at' => Carbon::now()
        ]);
        return response()->json([
            'message' => 'تم جعل جميع الرسائلك مقروئة',
        ]);

    }

    public function notificationscount(){
        return Auth::user()->notifications()->unread()->count();
    }





}
