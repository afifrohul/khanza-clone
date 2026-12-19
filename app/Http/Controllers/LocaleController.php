<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LocaleController extends Controller
{
    public function update(Request $request)
    {
        $validated = $request->validate([
            'locale' => 'required|in:id,en',
        ]);

        return back()->withCookie(
            cookie(
                'locale',
                $validated['locale'],
                60 * 24 
            )
        );
    }
}