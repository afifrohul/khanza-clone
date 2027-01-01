<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserController extends Controller
{

    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/user.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/user.attributes.name')
            ),
            'email' => Str::lower(
                __('resources/user.attributes.email')
            ),
            'password' => Str::lower(
                __('resources/user.attributes.password')
            ),
            'roles' => Str::lower(
                __('resources/user.attributes.roles')
            ),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try {

            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_users = User::with('roles:id,name');

            if ($search != '') {
                $raw_users->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $users = (clone $raw_users)->paginate($perPage)->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render('user/index', compact('users', 'filters'));
        } catch (\Exception $e) {
            Log::error('Error loading users: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Gagal memuat data pengguna.',
            ]);

            return back();
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $roles = Role::select('id', 'name as label', 'name as value')->get();

        return Inertia::render('user/create', compact('roles'));
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string',
                'email' => 'required|string|email',
                'password' => 'required|string|min:8',
                'roles' => 'required',
            ],
            [],
            $this->attributes()
        );

        try {
            $user = new User;
            $user->name = $request->name;
            $user->email = $request->email;
            $user->password = Hash::make($request->password);
            $user->email_verified_at = now();
            $user->save();

            $user->assignRole($request->roles);

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('users.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing user: '.$e->getMessage()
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
            $roles = Role::select('id', 'name as label', 'name as value')->get();
            $user = User::with('roles:id,name')->findOrFail($id);

            $user = [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->roles->pluck('name')->toArray()
            ];


            return Inertia::render(
                'user/edit',
                compact('user', 'roles')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading user for edit: '.$e->getMessage()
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
                'email' => 'required|string|email',
                'password' => 'nullable|string|min:8',
                'roles' => 'required',
            ],
            [],
            $this->attributes()
        );

        try {
            $user = User::findOrFail($id);
            $user->name = $request->name;
            $user->email = $request->email;
            
            if ($request->password != "") {
                $user->password = Hash::make($request->password);
            }

            $user->save();

            $user->syncRoles($request->roles);
            $user->touch();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('users.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating user: '.$e->getMessage()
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
            $user = User::findOrFail($id);
            $user->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting user: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
