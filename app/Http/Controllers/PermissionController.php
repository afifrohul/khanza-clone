<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Permission;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PermissionController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/permission.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/permission.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_permissions = Permission::query();

            if ($search != '') {
                $raw_permissions->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $permissions = (clone $raw_permissions)
                ->orderBy('created_at', 'desc')->orderBy('name', 'asc')
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'permission/index',
                compact('permissions', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading permissions: '.$e->getMessage()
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
        return Inertia::render('permission/create');
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string|unique:permissions,name',
            ],
            [],
            $this->attributes()
        );

        try {
            $permission = new Permission;
            $permission->name = $request->name;
            $permission->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('permissions.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing permission: '.$e->getMessage()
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
            $permission = Permission::findOrFail($id);

            return Inertia::render(
                'permission/edit',
                compact('permission')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading permission for edit: '.$e->getMessage()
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
                'name' => 'required|string|unique:permissions,name',
            ],
            [],
            $this->attributes()
        );

        try {
            $permission = Permission::findOrFail($id);
            $permission->name = $request->name;
            $permission->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('permissions.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating permission: '.$e->getMessage()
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
            $permission = Permission::findOrFail($id);
            $permission->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting permission: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
