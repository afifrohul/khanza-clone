<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EmployeeMedicalPersonnel extends Model
{

    protected $fillable = [
        'nip',
        'nik',
        'no_str',
        'no_sip',
        'kode_dpjp_bpjs',
        'ihs_practitioner_id'
    ];

    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }
}
