<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdditionVoucher extends Model
{
    //

    protected $fillable = [
        'addition_number', 'quantity', 'truck_number', 'status', 'employee_id', 'organization_id', 'warehouse_id', 'created_at'
    ];


    public function organization(){
        return $this->belongsTo(Organization::class, 'organization_id', 'id');
    }

    public function warehouse(){
        return $this->belongsTo(Warehouse::class, 'warehouse_id', 'id');
    }

    public function employee(){
        return $this->belongsTo(Employee::class, 'employee_id', 'id');
    }

    public function items(){
        return $this->hasMany(Item::class, 'addition_voucher_id', 'id');
    }



}
