<?php

namespace App\Traits;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;

trait BelongsToTenant
{
    /**
     * Boot the BelongsToTenant trait.
     */
    protected static function bootBelongsToTenant(): void
    {
        static::addGlobalScope('tenant', function (Builder $builder) {
            $user = Auth::user();

            // If user is not logged in or is super_admin, do not scope
            if (!$user || $user->hasRole('super_admin')) {
                return;
            }

            // If user is a WO (Tenant Owner), scope to their tenants
            if ($user->hasRole('wo')) {
                $builder->whereIn('tenant_id', $user->tenants->pluck('id'));
            }
            
            // TODO: If user is a Bride/Groom, scope to their specific wedding's tenant? 
            // Usually Bride accesses via a different context, but if they use this model:
            // $builder->where('user_id', $user->id); // specialized logic maybe?
        });

        static::creating(function ($model) {
            $user = Auth::user();
            if ($user && $user->hasRole('wo') && !$model->tenant_id) {
                // Auto assign to first tenant found (assuming single tenant per user for now)
                $tenant = $user->tenants->first();
                if ($tenant) {
                    $model->tenant_id = $tenant->id;
                }
            }
        });
    }
}
