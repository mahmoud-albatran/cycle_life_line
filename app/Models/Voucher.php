<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Voucher extends Model
{
    //
    protected $fillable = [
        'Voucher_number', 'quantity', 'truck_number', 'recipient_id', 'recipient_name', 'recipient_mobile', 'type', 'status', 'organization_id', 'warehouse_id', 'created_at'
    ];

    public function organization(){
        return $this->belongsTo(Organization::class, 'organization_id', 'id')->withDefault();
    }

    public function warehouse(){
        return $this->belongsTo(Warehouse::class, 'warehouse_id', 'id')->withDefault();
    }

    public function items(){
        return $this->hasMany(Item::class, 'voucher_id', 'id');
    }
}
