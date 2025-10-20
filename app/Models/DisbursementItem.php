<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DisbursementItem extends Model
{
    //

    protected $fillable = [
        'disbursement_id', 'item_id', 'quantity', 'created_at'
    ];


    public function item()
    {
        return $this->belongsTo(Item::class, 'item_id', 'id');
    }

    public function disbursement()
    {
        return $this->belongsTo(Disbursement::class, 'disbursement_id', 'id');
    }


}
