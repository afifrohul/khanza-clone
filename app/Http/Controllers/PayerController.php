<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Payer;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PayerController extends Controller
{
        private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/payer.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/payer.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_payers = Payer::query();

            if ($search != '') {
                $raw_payers->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $payers = (clone $raw_payers)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'payer/index',
                compact('payers', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading payers: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('index.error'),
            ]);

            return back();
        }
    }

    public function create()
    {
        return Inertia::render('payer/create');
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $payer = new Payer;
            $payer->name = $request->name;
            $payer->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('payers.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing payer: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('store.error'),
            ]);

            return back();
        }
    }

    public function edit($id)
    {
        try {
            $payer = Payer::findOrFail($id);

            return Inertia::render(
                'payer/edit',
                compact('payer')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading payer for edit: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('not_found'),
            ]);

            return back();
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate(
            [
                'name' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $payer = Payer::findOrFail($id);
            $payer->name = $request->name;
            $payer->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('payers.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating payer: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('update.error'),
            ]);

            return back();
        }
    }

    public function destroy($id)
    {
        try {
            $payer = Payer::findOrFail($id);
            $payer->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting payer: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
