const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const { default: autoprefixer } = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');

/**
 * Paths configuration
 */
const paths = {
  scss: {
    src: 'src/scss/**/*.scss',
    entry: 'src/scss/section-featured-products.scss',
    dest: 'assets/',
  },
  js: {
    src: 'src/js/**/*.js',
    dest: 'assets/',
  },
};

/**
 * Task: Compile SCSS to minified CSS with autoprefixer
 * Target: assets/section-featured-products.min.css
 */
function styles() {
  return gulp
    .src(paths.scss.entry)
    .pipe(sass().on('error', sass.logError))
    .pipe(
      autoprefixer({
        cascade: false,
        grid: true,
      })
    )
    .pipe(cleanCSS({ compatibility: 'ie11' }))
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(paths.scss.dest));
}

/**
 * Task: Copy JavaScript files to assets
 */
function scripts() {
  return gulp.src(paths.js.src).pipe(gulp.dest(paths.js.dest));
}

/**
 * Task: Watch for changes in SCSS and JS files
 */
function watch() {
  gulp.watch(paths.scss.src, styles);
  gulp.watch(paths.js.src, scripts);
}

/**
 * Export tasks
 */
exports.styles = styles;
exports.scripts = scripts;
exports.watch = watch;
exports.build = gulp.parallel(styles, scripts);
exports.default = gulp.parallel(styles, scripts);
