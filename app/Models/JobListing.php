<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\JobListing
 *
 * @property int $id
 * @property string $title
 * @property string $company
 * @property string $location
 * @property string $type
 * @property string|null $salary_range
 * @property string $description
 * @property array|null $requirements
 * @property array|null $benefits
 * @property int $job_category_id
 * @property string|null $company_logo
 * @property string|null $application_url
 * @property string|null $application_email
 * @property bool $is_featured
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $expires_at
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\JobCategory $jobCategory
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing query()
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereApplicationEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereApplicationUrl($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereBenefits($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereCompany($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereCompanyLogo($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereExpiresAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereIsFeatured($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereJobCategoryId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereLocation($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereRequirements($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereSalaryRange($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereTitle($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing active()
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing featured()
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing searchByKeyword(string $keyword)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing filterByLocation(string $location)
 * @method static \Illuminate\Database\Eloquent\Builder|JobListing filterByCategory(int $categoryId)
 * @method static \Database\Factories\JobListingFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class JobListing extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'company',
        'location',
        'type',
        'salary_range',
        'description',
        'requirements',
        'benefits',
        'job_category_id',
        'company_logo',
        'application_url',
        'application_email',
        'is_featured',
        'is_active',
        'expires_at',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'requirements' => 'array',
        'benefits' => 'array',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
        'expires_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the job category for this listing.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function jobCategory(): BelongsTo
    {
        return $this->belongsTo(JobCategory::class);
    }

    /**
     * Scope a query to only include active jobs.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope a query to only include featured jobs.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope a query to search by keyword.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $keyword
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSearchByKeyword(Builder $query, string $keyword): Builder
    {
        return $query->where(function ($q) use ($keyword) {
            $q->where('title', 'like', "%{$keyword}%")
              ->orWhere('company', 'like', "%{$keyword}%")
              ->orWhere('description', 'like', "%{$keyword}%");
        });
    }

    /**
     * Scope a query to filter by location.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $location
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeFilterByLocation(Builder $query, string $location): Builder
    {
        return $query->where('location', 'like', "%{$location}%");
    }

    /**
     * Scope a query to filter by category.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  int  $categoryId
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeFilterByCategory(Builder $query, int $categoryId): Builder
    {
        return $query->where('job_category_id', $categoryId);
    }
}