<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Traits\BelongsToTenant;

class Checklist extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'wedding_id',
        'task_name',
        'assigned_to',
        'is_completed',
        'due_date',
        'notes',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'due_date' => 'date',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function wedding()
    {
        return $this->belongsTo(Wedding::class);
    }
}
