<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Notifications\LoginNeedsVerfication;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class LoginController extends Controller
{
    //

    public function permissions(){

        $user = Auth::user()->roles()->with('permissions')->first();

        $permissions = [];
        foreach($user->permissions as $permission){
            // dd($permission->name);
            array_push($permissions, $permission->name);
        }

        // dd($permissions);

        return response()->json([
            'permissions' =>$permissions,
            'role' => Auth::user()->roles()->first(),
        ]);
    }

    public function index(Request $request){
        return response()->json([
            'current_token' => $request->user()->currentAccessToken(),
            'tokens' => $request->user()->tokens,
            'auth' => $request->user()
        ]);
    }


    public function submit(Request $request){

        // validate the email

        // $request->validate([
        //     'email' => 'required|email',

        // ]);

        // // find or create a user model
        // $user = User::firstOrCreate([
        //     'email' => $request->email,
        // ],[
        //     'name' => $request->name
        // ]
        // );


        // if(!$user){
        //     return response()->json(['message' => 'could not process a user with that email']);
        // }

        // $user->notify(new LoginNeedsVerfication());


        // // return back a response

        // return response()->json(['message' => 'تم إرسال رمز التحقق عبر البريدك الشخصي .']);





        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if($user){
            if(Hash::check($request->password, $user->password)){

                $user->notify(new LoginNeedsVerfication());
                return response()->json(['message' => 'The verification code has been sent to your personal email.']);

            }else{
                return response()->json(['message' => 'the password is not success'], 401);
            }
        }else{
            return response()->json(['message' => 'no user in database'], 401);
        }





        // return back a response

        return response()->json(['message' => 'The verification code has been sent to your personal email.']);


    }

    public function verifiy(Request $request){

        // validate the incoming request
        $request->validate([
            'email' => 'required|email',
            'login_code' => 'required| numeric| between:111111,999999',
            'device' => 'required'
        ]);


        // find the user
        $user = User::where('email', $request->email)->where('login_code', $request->login_code)->first();

        // is the code provided the same one saved?
        // if so, return back an auth token
        if($user){
            $user->update([
                'login_code' => null,
                'email_verified_at' => Carbon::now()
            ]);
            return $user->createToken($request->device)->plainTextToken;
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
            'message' => 'The profile has been updated successfully',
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
                'message' => 'Profile picture updated successfully',
                'user' => $user,
            ], 201);
        }
    }


    public function updatepass(Request $request){
        $request->validate([
            'old_password' => ['required'],
            'new_password' => ['required'],
            'confirm_password' => ['required'],
        ]);


        $user = Auth::user();
        if(Hash::check($request->old_password, $user->password)){
            if($request->new_password == $request->confirm_password){
                // dd($request->all());
                $user->update([
                    'password' => Hash::make($request->new_password)
                ]);
                return response()->json([
                    'message' => 'Password has been successfully changed',
                    'user' => $user,
                ], 201);
            }else{

                return response()->json(['message' => 'The new password does not match the password confirmation.'], 401);
            }
        }else{
            return response()->json(['message' => 'The current password does not match the password in the database'], 401);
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
        $user = Auth::user();
        $user->currentAccessToken()->delete();


        return response()->json([
            'message' => 'The logout has been recorded',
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
