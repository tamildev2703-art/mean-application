app.service("CourseService", function ($http) {
    let API_URL = "http://localhost:3000/api/course";

    this.getCourses = function () {
        return $http.get(API_URL);
    }

    this.addCourse = function (course) {
        return $http.post(API_URL, course);
    }

    this.deleteCourse = function (id) {
        return $http.delete(API_URL + "/" + id);
    }
})