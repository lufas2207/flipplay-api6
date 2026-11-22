<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    use HasFactory;

    protected $table = 'media';

    protected $fillable = [
        'title',
        'type',
        'synopsis',
        'image_url',
        'release_year',
    ];

    public function users()
    {
        return $this->belongsToMany(
            User::class,
            'collections',
            'media_id',
            'user_id'
        )->withPivot('status')->withTimestamps();
    }
}
