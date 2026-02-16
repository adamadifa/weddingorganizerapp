<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Timeline extends Model
{
    protected $fillable = [
        'wedding_id',
        'title',
        'description',
        'start_time',
        'end_time',
        'location',
        'pic',
        'sort_order',
    ];

    public function wedding()
    {
        return $this->belongsTo(Wedding::class);
    }
}
