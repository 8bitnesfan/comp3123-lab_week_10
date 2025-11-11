import React, { useState } from "react";

const DataEntryForm = () => {
    const [formData, setFormData] = useState({
        email: "",
        fullName: "",
        address: "",
        address2: "",
        city: "",
        province: "",
        postalCode: "",
        termsAccepted: false,
    });

    const [errors, setErrors] = useState({});
    const [submittedData, setSubmittedData] = useState(null);

    const provinces = [
        "Alberta",
        "British Columbia",
        "Manitoba",
        "New Brunswick",
        "Newfoundland and Labrador",
        "Nova Scotia",
        "Ontario",
        "Prince Edward Island",
        "Quebec",
        "Saskatchewan",
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
        if (!formData.address.trim()) newErrors.address = "Address is required";
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.province) newErrors.province = "Province is required";
        if (!formData.postalCode.trim()) newErrors.postalCode = "Postal code is required";
        if (!formData.termsAccepted)
            newErrors.termsAccepted = "You must agree to the terms & conditions";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            setSubmittedData(formData);
        }
    };

    return (
        <div
            style={{
                maxWidth: "650px",
                margin: "40px auto",
                padding: "30px",
                border: "2px solid #28a745",
                borderRadius: "10px",
                backgroundColor: "#fff",
            }}
        >
            <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Data Entry Form</h2>

            <form onSubmit={handleSubmit}>
                {/* Email & Name */}
                <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                    <div style={{ flex: 1 }}>
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control"
                            style={{ width: "100%" }}
                        />
                        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
                    </div>

                    <div style={{ flex: 1 }}>
                        <label>Name</label>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="form-control"
                            style={{ width: "100%" }}
                        />
                        {errors.fullName && <span style={{ color: "red" }}>{errors.fullName}</span>}
                    </div>
                </div>

                {/* Address */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Address</label>
                    <input
                        type="text"
                        name="address"
                        placeholder="1234 Main St"
                        value={formData.address}
                        onChange={handleChange}
                        className="form-control"
                        style={{ width: "100%" }}
                    />
                    {errors.address && <span style={{ color: "red" }}>{errors.address}</span>}
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Address 2</label>
                    <input
                        type="text"
                        name="address2"
                        placeholder="Apartment, studio, or floor"
                        value={formData.address2}
                        onChange={handleChange}
                        className="form-control"
                        style={{ width: "100%" }}
                    />
                </div>

                {/* City / Province / Postal Code */}
                <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                    <div style={{ flex: 1 }}>
                        <label>City</label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="form-control"
                        />
                        {errors.city && <span style={{ color: "red" }}>{errors.city}</span>}
                    </div>

                    <div style={{ flex: 1 }}>
                        <label>Province</label>
                        <select
                            name="province"
                            value={formData.province}
                            onChange={handleChange}
                            className="form-control"
                            style={{ width: "100%" }}
                        >
                            <option value="">Choose...</option>
                            {provinces.map((prov) => (
                                <option key={prov} value={prov}>
                                    {prov}
                                </option>
                            ))}
                        </select>
                        {errors.province && <span style={{ color: "red" }}>{errors.province}</span>}
                    </div>

                    <div style={{ flex: 1 }}>
                        <label>Postal Code</label>
                        <input
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleChange}
                            className="form-control"
                        />
                        {errors.postalCode && <span style={{ color: "red" }}>{errors.postalCode}</span>}
                    </div>
                </div>

                {/* Terms & Submit */}
                <div style={{ marginBottom: "15px", textAlign: "center" }}>
                    <label>
                        <input
                            type="checkbox"
                            name="termsAccepted"
                            checked={formData.termsAccepted}
                            onChange={handleChange}
                        />{" "}
                        Agree Terms & Condition?
                    </label>
                    {errors.termsAccepted && (
                        <div style={{ color: "red" }}>{errors.termsAccepted}</div>
                    )}
                </div>

                <div style={{ textAlign: "center" }}>
                    <button
                        type="submit"
                        style={{
                            backgroundColor: "#28a745",
                            color: "white",
                            padding: "8px 20px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                        }}
                    >
                        Submit
                    </button>
                </div>
            </form>

            {/* Display submitted info */}
            {submittedData && (
                <div
                    style={{
                        border: "1px solid #28a745",
                        padding: "20px",
                        marginTop: "30px",
                    }}
                >
                    <p>
                        <strong style={{ color: "green" }}>Email:</strong>{" "}
                        {submittedData.email}
                    </p>
                    <p>
                        <strong style={{ color: "green" }}>Full Name:</strong>{" "}
                        {submittedData.fullName}
                    </p>
                    <p>
                        <strong style={{ color: "green" }}>Address:</strong>{" "}
                        {submittedData.address}
                    </p>
                    {submittedData.address2 && (
                        <p>
                            <strong style={{ color: "green" }}>Address 2:</strong>{" "}
                            {submittedData.address2}
                        </p>
                    )}
                    <p>
                        <strong style={{ color: "green" }}>City:</strong>{" "}
                        {submittedData.city}
                    </p>
                    <p>
                        <strong style={{ color: "green" }}>Province:</strong>{" "}
                        {submittedData.province}
                    </p>
                    <p>
                        <strong style={{ color: "green" }}>Postal Code:</strong>{" "}
                        {submittedData.postalCode}
                    </p>
                </div>
            )}
        </div>
    );
};

export default DataEntryForm;