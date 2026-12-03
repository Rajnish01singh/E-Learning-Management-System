
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../services/api";
import generateCertificate from "../../utils/generateCertificate";

function getYouTubeEmbedUrl(url) {
    if (!url) return "";

    try {
        const parsedUrl = new URL(url);

        if (parsedUrl.hostname.includes("youtu.be")) {
            return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`;
        }

        if (parsedUrl.hostname.includes("youtube.com")) {
            if (parsedUrl.pathname === "/watch") {
                return `https://www.youtube.com/embed/${parsedUrl.searchParams.get("v")}`;
            }

            if (parsedUrl.pathname.startsWith("/embed/")) {
                return url;
            }
        }

        return url;
    } catch {
        return url;
    }
}

function LearningRoom() {
    const { courseId } = useParams();

    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);

    const [progress, setProgress] = useState({
        totalLessons: 0,
        completedLessons: 0,
        progress: 0,
        status: "active",
        completedLessonIds: [],
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [marking, setMarking] = useState(false);

    useEffect(() => {
        console.log("Learning Room Loaded!");
        console.log("Course ID:", courseId);

        fetchLearningRoom();
    }, [courseId]);
    const fetchLearningRoom = async () => {
        try {
            setLoading(true);
            setError("");

            const [courseResponse, lessonResponse, progressResponse] =
                await Promise.all([
                    API.get(`/courses/${courseId}`),
                    API.get(`/lessons/course/${courseId}`),
                    API.get(`/progress/${courseId}`),
                ]);

            // console.log("Course ID:", courseId);
            // console.log("Lesson API Response:", lessonResponse.data);
            // console.log("Lessons:", lessonResponse.data.lessons);
            setCourse(courseResponse.data.course);
            setLessons(lessonResponse.data.lessons || []);

            setProgress({
                totalLessons: progressResponse.data.totalLessons,
                completedLessons: progressResponse.data.completedLessons,
                progress: progressResponse.data.progress,
                status: progressResponse.data.status,
                completedLessonIds:
                    progressResponse.data.completedLessonIds || [],
            });

            const fetchedLessons = lessonResponse.data.lessons || [];

            if (fetchedLessons.length > 0) {
                const completedIds =
                    progressResponse.data.completedLessonIds || [];

                const nextIncompleteLesson = fetchedLessons.find(
                    (lesson) => !completedIds.includes(lesson._id)
                );

                setSelectedLesson(
                    nextIncompleteLesson || fetchedLessons[fetchedLessons.length - 1]
                );
            }
        } catch (err) {
            console.error("Learning Room Error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load the Learning Room."
            );
        } finally {
            setLoading(false);
        }
    };

    const isLessonCompleted = (lessonId) => {
        return progress.completedLessonIds.includes(lessonId);
    };
    const currentLessonIndex = lessons.findIndex(
        (lesson) => lesson._id === selectedLesson?._id
    );

    const handlePreviousLesson = () => {
        if (currentLessonIndex > 0) {
            setSelectedLesson(lessons[currentLessonIndex - 1]);
        }
    };

    const handleNextLesson = () => {
        if (currentLessonIndex < lessons.length - 1) {
            setSelectedLesson(lessons[currentLessonIndex + 1]);
        }
    };

    const handleMarkComplete = async () => {
        if (!selectedLesson || isLessonCompleted(selectedLesson._id)) {
            return;
        }

        try {
            setMarking(true);

            const response = await API.post(
                `/progress/${selectedLesson._id}/complete`
            );

            // Refresh progress using the backend's latest calculation.
            const progressResponse = await API.get(`/progress/${courseId}`);

            setProgress({
                totalLessons: progressResponse.data.totalLessons,
                completedLessons: progressResponse.data.completedLessons,
                progress: progressResponse.data.progress,
                status: progressResponse.data.status,
                completedLessonIds:
                    progressResponse.data.completedLessonIds || [],
            });
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update lesson progress."
            );
        } finally {
            setMarking(false);
        }
    };


    const handleDownloadCertificate = async () => {
        try {
            const response = await API.post(
                `/certificates/${course._id}/generate`
            );

            const certificate = response.data.certificate;

            generateCertificate({
                studentName: certificate.studentName,
                courseName: certificate.courseName,
                certificateId: certificate.certificateId,
                completionDate: certificate.completionDate,
            });

        } catch (error) {
            console.error("Certificate Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to generate certificate."
            );
        }
    };


    if (loading) {
        return (
            <div className="container text-center py-5">
                <div className="spinner-border text-primary" />
                <p className="mt-3">Loading Learning Room...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{error}</div>
                <Link to="/student/my-learning" className="btn btn-primary">
                    Back to My Learning
                </Link>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <div>
                    <Link
                        to="/student/my-learning"
                        className="text-decoration-none"
                    >
                        ← Back to My Learning
                    </Link>

                    <h3 className="mt-2 mb-1">
                        {course?.title || "Learning Room"}
                    </h3>

                    <p className="text-muted mb-0">
                        Continue learning and complete your lessons.
                    </p>
                </div>

                <div className="text-end">
                    <h5 className="mb-1">{progress.progress}% Completed</h5>
                    <small className="text-muted">
                        {progress.completedLessons} of{" "}
                        {progress.totalLessons} lessons
                    </small>
                </div>
            </div>

            {/* Course Progress */}
            <div className="progress mb-4" style={{ height: "12px" }}>
                <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: `${progress.progress}%` }}
                    aria-valuenow={progress.progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                />
            </div>
            {progress.progress === 100 && progress.totalLessons > 0 && (
                <div className="alert alert-success d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                    <div>
                        <h5 className="mb-1">Congratulations! 🎉</h5>
                        <p className="mb-0">
                            You have successfully completed this course.
                        </p>
                    </div>

                    <button
                        className="btn btn-success"
                        onClick={handleDownloadCertificate}
                    >
                        Download Certificate
                    </button>
                </div>
            )}

            <div className="row g-4">
                {/* Main Lesson Area */}
                <div className="col-lg-8">
                    {selectedLesson ? (
                        <div className="card shadow-sm border-0">
                            <div className="card-body">
                                <h4 className="mb-3">
                                    {selectedLesson.title}
                                </h4>

                                {selectedLesson.videoUrl ? (
                                    <div
                                        className="ratio ratio-16x9 mb-4"
                                    >
                                        <iframe
                                            src={getYouTubeEmbedUrl(
                                                selectedLesson.videoUrl
                                            )}
                                            title={selectedLesson.title}
                                            allowFullScreen
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        />
                                    </div>
                                ) : (
                                    <div className="bg-light rounded p-5 text-center mb-4">
                                        <h5>No video available</h5>
                                        <p className="text-muted mb-0">
                                            Please read the lesson material below.
                                        </p>
                                    </div>
                                )}

                                <p className="text-muted">
                                    {selectedLesson.description}
                                </p>

                                <hr />

                                <h5>Lesson Material</h5>

                                <div
                                    className="mb-4"
                                    style={{ whiteSpace: "pre-wrap" }}
                                >
                                    {selectedLesson.content ||
                                        "No additional study material available."}
                                </div>

                                {selectedLesson.duration && (
                                    <p>
                                        <strong>Duration:</strong>{" "}
                                        {selectedLesson.duration}
                                    </p>
                                )}

                                <button
                                    className={`btn ${isLessonCompleted(selectedLesson._id)
                                        ? "btn-success"
                                        : "btn-primary"
                                        }`}
                                    onClick={handleMarkComplete}
                                    disabled={
                                        marking ||
                                        isLessonCompleted(selectedLesson._id)
                                    }
                                >
                                    {marking
                                        ? "Updating..."
                                        : isLessonCompleted(selectedLesson._id)
                                            ? "✓ Lesson Completed"
                                            : "Mark as Complete"}
                                </button>
                                <div className="d-flex justify-content-between mt-4">

                                    <button
                                        className="btn btn-outline-secondary"
                                        onClick={handlePreviousLesson}
                                        disabled={currentLessonIndex <= 0}
                                    >
                                        ← Previous Lesson
                                    </button>

                                    <button
                                        className="btn btn-primary"
                                        onClick={handleNextLesson}
                                        disabled={
                                            currentLessonIndex === -1 ||
                                            currentLessonIndex >= lessons.length - 1
                                        }
                                    >
                                        Next Lesson →
                                    </button>

                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="alert alert-info">
                            No lessons have been added to this course yet.
                            Please check again later.
                        </div>
                    )}
                </div>

                {/* Lesson Sidebar */}
                <div className="col-lg-4">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0">Course Lessons</h5>
                        </div>

                        <div className="list-group list-group-flush">
                            {lessons.map((lesson, index) => {
                                const completed = isLessonCompleted(lesson._id);
                                const active =
                                    selectedLesson?._id === lesson._id;

                                return (
                                    <button
                                        key={lesson._id}
                                        type="button"
                                        className={`list-group-item list-group-item-action ${active ? "active" : ""
                                            }`}
                                        onClick={() =>
                                            setSelectedLesson(lesson)
                                        }
                                    >
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div className="text-start">
                                                <strong>
                                                    {index + 1}. {lesson.title}
                                                </strong>

                                                <div className="small">
                                                    {lesson.duration || "Lesson"}
                                                </div>
                                            </div>

                                            <span
                                                className={`badge ${completed
                                                    ? "bg-success"
                                                    : active
                                                        ? "bg-light text-dark"
                                                        : "bg-secondary"
                                                    }`}
                                            >
                                                {completed
                                                    ? "Completed"
                                                    : "Pending"}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {lessons.length > 0 && (
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <span>Overall Progress</span>
                                    <strong>{progress.progress}%</strong>
                                </div>

                                <div
                                    className="progress mt-2"
                                    style={{ height: "8px" }}
                                >
                                    <div
                                        className="progress-bar bg-success"
                                        style={{
                                            width: `${progress.progress}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LearningRoom;
