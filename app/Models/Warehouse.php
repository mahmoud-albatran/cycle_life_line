<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Warehouse extends Model
{
    //
    protected $fillable = [
        'name', 'point', 'location', 'size', 'status', 'organization_id', 'user_id'
    ];




    protected function casts(): array
    {
        return [
            'point' => 'array',
        ];
    }



    public function manager(){
        return $this->belongsTo(User::class, 'user_id', 'id')->withDefault();
    }

    public function organization(){
        return $this->belongsTo(Organization::class)->withDefault();
    }


    public function  additionvouchers(){
        return $this->hasMany(AdditionVoucher::class, 'warehouse_id', 'id');
    }

    public function disbursementvouchers(){
        return $this->hasMany(Disbursement::class, 'warehouse_id', 'id');
    }

    public function  items(){
        return $this->hasMany(Item::class, 'warehouse_id', 'id');
    }

    public function employees(){
        return $this->hasMany(Employee::class, 'warehouse_id', 'id');
    }
}
