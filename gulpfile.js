import gulp from "gulp";
import shell from "gulp-shell";


gulp.task("parcel", shell.task("npx parcel index.html"));


gulp.task("test:mocha", shell.task("npx mocha"));


gulp.task(
  "test:cypress",
  shell.task("npx cypress run", {
    env: { CYPRESS_BASE_URL: "http://localhost:1234" },
  })
);


gulp.task("default", gulp.series("parcel"));
