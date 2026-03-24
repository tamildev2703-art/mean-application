let app = angular.module("courseApp", ["ngRoute"]);

app.config(function ($routeProvider) {
    $routeProvider
        .when("/", {
            templateUrl: "views/home.html",
            controller: "HomeController"
        })
        .when("/courses", {
            templateUrl: "views/courses.html",
            controller: "CourseController"
        })
        .when("/add-course", {
            templateUrl: "views/add-course.html",
            controller: "CourseController"
        })
})

app.controller("CourseController", function ($scope, CourseService, $location) {
    $scope.courses = [];

    $scope.loadCourses = function () {
        CourseService.getCourses().then(function (res) {
            $scope.courses = res.data;
            // console.log($scope.courses);
        })
    }
    $scope.loadCourses();

    $scope.addCourse = function (course) {
        CourseService.addCourse(course).then(function (res) {
            if (res.data) {
                $location.path("/courses");
            }
        })
    }

    $scope.deleteCourse = function (id) {
        CourseService.deleteCourse(id).then(function (res) {
            alert(res.data.message);
            $scope.loadCourses();
        })
    }
})