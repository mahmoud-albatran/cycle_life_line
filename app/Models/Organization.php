<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Organization extends Model
{
    //


    protected $fillable = [
        'name', 'email', 'whats_number', 'user_id'
    ];


    public function Observer(){
        return $this->belongsTo(User::class, 'user_id', 'id')->withDefault();
    }

    public function warehouses(){
        return $this->hasMany(Warehouse::class);
    }

    public function items(){
        return $this->hasMany(Item::class, 'organization_id', 'id');
    }


    public function additionvouchers(){
        return $this->hasMany(AdditionVoucher::class, 'organization_id', 'id');
    }

    public function disbursementvouchers(){
        return $this->hasMany(Disbursement::class, 'organization_id', 'id');
    }



}
