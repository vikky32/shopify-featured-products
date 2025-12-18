const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');

/**
 * Task: Compile SASS to minified CSS
 * Target: assets/section-featured-products.min.css
 */
gulp.task('styles', function () {
  return gulp.src('src/scss/section-featured-products.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('assets/'));
});

/**
 * Task: Watch for changes in SCSS files
 */
gulp.task('watch', function () {
  gulp.watch('src/scss/**/*.scss', gulp.series('styles'));
});