import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import { useOutletContext } from "react-router-dom";

function FormDashboard( { setShowChangeBadge }) {
  const { Formik } = formik;

  const {
    formTitle = "Form Title",
    validationSchema,
    initialValues = {},
    onAdd,
    formFields = [],
    submitText = "Submit",
  } = useOutletContext();

  return (
    <>
      <h4 className="fw-bold mb-3">{formTitle}</h4>
      <Formik
        validationSchema={validationSchema}
        initialValues={initialValues}
        onSubmit={(values, { resetForm }) => {
          onAdd(values);
          resetForm();
          setShowChangeBadge(false);
        }}
      >
        {({ handleSubmit, handleChange, values, touched, errors }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Row className="mb-3">
              {formFields.map((field) => {
                const inputElement =
                  field.type === "select" ? (
                    <Form.Select
                      name={field.name}
                      value={values[field.name]}
                      onChange={(e) => {
                        handleChange(e);
                        setShowChangeBadge(true);
                      }}
                      isInvalid={touched[field.name] && !!errors[field.name]}
                      isValid={touched[field.name] && !errors[field.name]}
                    >
                      <option value="">
                        {field.placeholder || "Choose..."}
                      </option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Form.Select>
                  ) : (
                    <div>
                      <Form.Control
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={(e) => {
                          handleChange(e);
                          setShowChangeBadge(true);
                        }}
                        isValid={touched[field.name] && !errors[field.name]}
                        isInvalid={touched[field.name] && !!errors[field.name]}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors[field.name]}
                      </Form.Control.Feedback>
                    </div>
                  );
                return (
                  <>
                    <Form.Group as={Col} md={field.md || 12} controlId={field.name} key={field.name}>
                      <Form.Label>{field.label}</Form.Label>
                      {inputElement}
                    </Form.Group>
                  </>
                );
              })}
            </Row>
            <Button type="submit">{submitText}</Button>
          </Form>
        )}
      </Formik>
    </>
  );
}

export default FormDashboard;
