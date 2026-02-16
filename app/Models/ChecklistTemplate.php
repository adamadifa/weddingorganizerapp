<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Traits\BelongsToTenant;

class ChecklistTemplate extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'task_name',
        'assigned_to',
        'days_before_wedding',
        'notes',
    ];
    //
}
