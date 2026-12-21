<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\PaymentMethod;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PaymentMethodController extends Controller
{
        private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/payment_method.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/payment_method.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_payment_methods = PaymentMethod::query();

            if ($search != '') {
                $raw_payment_methods->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $payment_methods = (clone $raw_payment_methods)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'paymentMethod/index',
                compact('payment_methods', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading payment methods: '.$e->getMessage()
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
        return Inertia::render('paymentMethod/create');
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
            $payment_method = new PaymentMethod;
            $payment_method->name = $request->name;
            $payment_method->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('payment-methods.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing payment method: '.$e->getMessage()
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
            $payment_method = PaymentMethod::findOrFail($id);

            return Inertia::render(
                'paymentMethod/edit',
                compact('payment_method')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading payment method for edit: '.$e->getMessage()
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
            $payment_method = PaymentMethod::findOrFail($id);
            $payment_method->name = $request->name;
            $payment_method->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('payment-methods.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating payment method: '.$e->getMessage()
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
            $payment_method = PaymentMethod::findOrFail($id);
            $payment_method->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting payment method: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
