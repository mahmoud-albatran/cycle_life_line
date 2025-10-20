<?php

use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\EmployeeController;
use App\Http\Controllers\Admin\MapController;
use App\Http\Controllers\Admin\OrganizationController;
use App\Http\Controllers\Admin\PermissionController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\RolePermissionController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WarehouseController;
use App\Http\Controllers\app\AuthEmploeeController;
use App\Http\Controllers\Controller;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\Manager\AdditionItemController;
use App\Http\Controllers\Manager\AdditionVoucherController;
use App\Http\Controllers\Manager\DisbursementController;
use App\Http\Controllers\Manager\DisbursementItemController;
use App\Http\Controllers\Manager\VoucherController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');




Route::get('/user', [LoginController::class, 'index'])->middleware('auth:sanctum');
Route::get('/user/permissions', [LoginController::class, 'permissions'])->middleware('auth:sanctum');
Route::post('/user/profile', [LoginController::class, 'updateprofile'])->middleware('auth:sanctum');
Route::post('/user/photo', [LoginController::class, 'updatephoto'])->middleware('auth:sanctum');
Route::post('/user/pass', [LoginController::class, 'updatepass'])->middleware('auth:sanctum');


// login start

Route::post('/login', [LoginController::class, 'submit']);
Route::post('/login/verify', [LoginController::class, 'verifiy']);
// login end



Route::get('organization/observer', [OrganizationController::class, 'observer']);
Route::get('warehouses/manager', [WarehouseController::class, 'manager']);
Route::get('warehouses/organization', [WarehouseController::class, 'organization']);

Route::get('employees/warehouse', [EmployeeController::class, 'AllWarehouse'])->middleware(['auth:sanctum']); // for get warehose to add employee
Route::get('Addition-voucher/organization', [AdditionVoucherController::class, 'organization']);
Route::get('items/category', [AdditionItemController::class, 'AllCategories'])->middleware(['auth:sanctum']); // for get category to add item and filtter items
Route::get('items/warehouse', [AdditionItemController::class, 'AllWarehouses'])->middleware(['auth:sanctum']); // for get warehouses to fillter item

Route::get('vouchers-Addition/report', [VoucherController::class, 'report'])->middleware(['auth:sanctum']);
Route::get('vouchers-Disbursement/report', [VoucherController::class, 'DisbursementReport'])->middleware(['auth:sanctum']);
Route::post('Disbursement-items/{id}', [DisbursementItemController::class, 'destroy'])->middleware(['auth:sanctum']);



Route::get('map/warehouses', [MapController::class, 'mapWarehouse'])->middleware(['auth:sanctum']);


Route::group(['middleware' => 'auth:sanctum'], function(){
    Route::resource('users', UserController::class);
    Route::resource('organizations', OrganizationController::class);
    Route::resource('warehouses', WarehouseController::class);
    Route::resource('categories', CategoryController::class);
    Route::resource('employees', EmployeeController::class);

    Route::resource('Addition-vouchers', AdditionVoucherController::class);
    Route::get('Addition-voucher/warehouses', [AdditionVoucherController::class, 'warehouse']);
    Route::get('Addition-voucher/employees', [AdditionVoucherController::class, 'employee']);
    Route::post('Addition-voucher/Calculate', [AdditionVoucherController::class, 'calculate']);

    Route::resource('Disbursement-voucher', DisbursementController::class);
    Route::resource('Disbursement-items', DisbursementItemController::class);

    Route::resource('items', AdditionItemController::class);





    Route::resource('roles', RoleController::class);
    Route::resource('permissions', PermissionController::class);
    Route::resource('role-permissions', RolePermissionController::class);



    Route::get('statistics', [OrganizationController::class, 'Allstatistics']);


    Route::delete('/logout', [LoginController::class, 'destroy']);
});



// application start
// Route::get('auth/tokens', [AuthEmploeeController::class, 'index'])->middleware('auth:sanctum');
// Route::post('auth/login',[AuthEmploeeController::class, 'login'])->middleware('guest:sanctum');
// Route::post('auth/verifiy',[AuthEmploeeController::class, 'verifiy'])->middleware('guest:sanctum');
// Route::post('updateprofile', [AuthEmploeeController::class, 'update'])->middleware('auth:sanctum');
// Route::post('updateotherprofile', [AuthEmploeeController::class, 'updateother'])->middleware('auth:sanctum');
// Route::post('updatepassword', [AuthEmploeeController::class, 'updatepass'])->middleware('auth:sanctum');
// Route::get('/logout', [AuthEmploeeController::class, 'destroy'])->middleware('auth:sanctum');
// Route::put('/update-token', [AuthEmploeeController::class, 'updateToken'])->middleware('auth:sanctum');
// Route::get('/notifications', [AuthEmploeeController::class, 'notifies'])->middleware('auth:sanctum');
// Route::put('notifications/read_at', [AuthEmploeeController::class, 'notificationsread'])->middleware('auth:sanctum');
// Route::get('notifications/count', [AuthEmploeeController::class, 'notificationscount'])->middleware('auth:sanctum');





