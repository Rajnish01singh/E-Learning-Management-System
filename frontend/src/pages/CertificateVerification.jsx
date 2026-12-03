
import { useState } from "react";
import API from "../services/api";

function CertificateVerification() {
    const [certificateId, setCertificateId] = useState("");
    const [certificate, setCertificate] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleVerify = async (e) => {
        e.preventDefault();

        if (!certificateId.trim()) {
            setError("Please enter a certificate ID.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setCertificate(null);

            const response = await API.get(
                `/certificates/verify/${encodeURIComponent(
                    certificateId.trim()
                )}`
            );

            if (response.data.valid) {
                setCertificate(response.data.certificate);
            } else {
                setError("Invalid certificate.");
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Certificate verification failed."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setCertificateId("");
        setCertificate(null);
        setError("");
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-7 col-md-9">

                    <div className="card shadow border-0">
                        <div className="card-body p-4 p-md-5">

                            <div className="text-center mb-4">
                                <h2 className="fw-bold text-primary">
                                    Certificate Verification
                                </h2>

                                <p className="text-muted">
                                    Verify the authenticity of your
                                    E-Learning course certificate.
                                </p>
                            </div>

                            <form onSubmit={handleVerify}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Certificate ID
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control form-control-lg"
                                        placeholder="Enter your certificate ID"
                                        value={certificateId}
                                        onChange={(e) =>
                                            setCertificateId(e.target.value)
                                        }
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Verifying..."
                                        : "Verify Certificate"}
                                </button>
                            </form>

                            {error && (
                                <div className="alert alert-danger mt-4 mb-0">
                                    <strong>Verification Failed!</strong>
                                    <p className="mb-0">{error}</p>
                                </div>
                            )}

                            {certificate && (
                                <div className="alert alert-success mt-4">
                                    <h4 className="text-success mb-3">
                                        ✓ Valid Certificate
                                    </h4>

                                    <hr />

                                    <p>
                                        <strong>Student Name:</strong>{" "}
                                        {certificate.studentName}
                                    </p>

                                    <p>
                                        <strong>Course Name:</strong>{" "}
                                        {certificate.courseName}
                                    </p>

                                    <p>
                                        <strong>Certificate ID:</strong>{" "}
                                        {certificate.certificateId}
                                    </p>

                                    <p className="mb-0">
                                        <strong>Completion Date:</strong>{" "}
                                        {new Date(
                                            certificate.completionDate
                                        ).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </p>

                                    <button
                                        className="btn btn-outline-success mt-3"
                                        onClick={handleReset}
                                    >
                                        Verify Another Certificate
                                    </button>
                                </div>
                            )}

                        </div>
                    </div>

                    <p className="text-center text-muted mt-3">
                        E-Learning Management System
                    </p>

                </div>
            </div>
        </div>
    );
}

export default CertificateVerification;
