<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Poly extends Model
{
    protected $casts = [
        'is_active' => 'string',
    ];
}
