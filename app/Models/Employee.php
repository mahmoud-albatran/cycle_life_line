<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Employee extends Authenticatable
{
    //
      use HasFactory, Notifiable, HasApiTokens;

    protected $fillable = [
        'identity', 'name', 'phone', 'email', 'password', 'login_code', 'warehouse_id'
    ];


    public function warehouse(){
        return $this->belongsTo(Warehouse::class, 'warehouse_id', 'id');
    }


    public function AdditionVouchers(){
        return $this->hasMany(AdditionVoucher::class,  'employee_id', 'id');
    }


    public function disbursementvouchers(){
        return $this->hasMany(Disbursement::class, 'employee_id', 'id');
    }
}
