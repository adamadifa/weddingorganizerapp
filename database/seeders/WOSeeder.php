<?php

namespace Database\Seeders;

use App\Models\Tenant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class WOSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create WO User
        $user = User::firstOrCreate(
            ['email' => 'wo@wo.com'],
            [
                'name' => 'Wedding Organizer Demo',
                'password' => Hash::make('password'),
            ]
        );

        $user->assignRole('wo');

        // Create Tenant for this WO
        Tenant::firstOrCreate(
            ['user_id' => $user->id],
            [
                'business_name' => 'WO Sejahtera',
                'domain' => 'sejahtera',
                'status' => 'active',
            ]
        );
    }
}
