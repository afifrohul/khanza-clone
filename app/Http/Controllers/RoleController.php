<?php

namespace App\Http\Controllers;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class RoleController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/role.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/role.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_roles = Role::with(['permissions:id,name,created_at,updated_at'])->select('id', 'name', 'created_at', 'updated_at');

            if ($search != '') {
                $raw_roles->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $roles = (clone $raw_roles)
                ->paginate($perPage)
                ->withQueryString();

            $roles->through(function ($role) {
                return [
                    'id' => $role->id,
                    'name' => $role->name,
                    'created_at' => $role->created_at,
                    'updated_at' => max(
                        $role->updated_at,
                        $role->permissions->max('updated_at')
                    ),
                    'permissions' => $role->permissions?->pluck('name')->toArray(),
                ];
            });

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'role/index',
                compact('roles', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading roles: '.$e->getMessage()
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
        $permissions = Permission::select('id', 'name as label', 'name as value')->get();
        return Inertia::render('role/create', compact('permissions'));
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string|unique:roles,name',
                'permissions' => 'required'
            ],
            [],
            $this->attributes()
        );

        try {
            $role = new Role;
            $role->name = $request->name;
            $role->save();

            $role->givePermissionTo($request->permissions);

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('roles.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing role: '.$e->getMessage()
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
            $permissions = Permission::select('id', 'name as label', 'name as value')->get();
            $role = Role::with('permissions:id,name')->findOrFail($id);

            $role = [
                'id' => $role->id,
                'name' => $role->name,
                'permissions' => $role->permissions->pluck('name')->toArray()
            ];

            return Inertia::render(
                'role/edit',
                compact('role', 'permissions')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading role for edit: '.$e->getMessage()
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
                'name' => ['required', Rule::unique('roles')->ignore($id)],
                'permissions' => 'required'
            ],
            [],
            $this->attributes()
        );

        try {
            $role = Role::findOrFail($id);
            $role->name = $request->name;
            $role->save();

            $role->syncPermissions($request->permissions);
            $role->touch();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('roles.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating role: '.$e->getMessage()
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
            $role = Role::findOrFail($id);
            $role->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting role: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
