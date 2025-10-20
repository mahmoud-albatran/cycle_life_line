<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Disbursement extends Model
{
    //

    protected $fillable = [
        'name', 'quantity', 'status', 'notes', 'employee_id', 'organization_id', 'warehouse_id'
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


    public function items()
    {
        return $this->belongsToMany(
            Item::class,
            'disbursement_items',
            'disbursement_id',
            'item_id',
            'id',
            'id'
        )->withPivot(['quantity']);
    }

        public function disbursementItems(){
        return $this->hasMany(DisbursementItem::class, 'disbursement_id', 'id');
    }





}
