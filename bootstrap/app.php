<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // 未認証時のリダイレクト先を親ポータル（http://18.182.179.224/）に強制する
        $middleware->redirectGuestsTo(function (Request $request) {
            return 'http://18.182.179.224/';
        });
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();