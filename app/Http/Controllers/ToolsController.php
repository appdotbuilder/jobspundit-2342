<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class ToolsController extends Controller
{
    /**
     * Display the tools index page.
     */
    public function index()
    {
        return Inertia::render('tools/index');
    }

    /**
     * Display the specified tool.
     */
    public function show(string $tool)
    {
        switch ($tool) {
            case 'cover-letter':
                return Inertia::render('tools/cover-letter');
            case 'dp-maker':
                return Inertia::render('tools/dp-maker');
            case 'resume-builder':
                return Inertia::render('tools/resume-builder');
            default:
                abort(404);
        }
    }
}