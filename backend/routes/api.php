<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StageController;

Route::get('/stages', [StageController::class, 'index']);
