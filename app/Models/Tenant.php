<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tenant extends Model
{
    protected $fillable = [
        'user_id',
        'business_name',
        'domain',
        'logo',
        'theme_color',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
