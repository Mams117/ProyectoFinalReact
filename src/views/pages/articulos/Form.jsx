import React, { useContext, useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  FormGroup,
  Form,
  Input,
  Container,
  Row,
  Col,
} from "reactstrap";

import { Link, useParams } from "react-router-dom";
import ArticuloContext from "context/ArticuloContext";
import ArticuloFormValidate from "../../../services/ArticuloForm";
import { useForm } from "hooks/useForm";
import Header from "components/Headers/Header";
import ListCategorias from "../categoria/List";
import { isTemplateExpression } from "typescript";

const initialForm = {
  cantidad: "",
  descripcion: "",
  estado: "",
  nombre: "",
  categoria: "",
};

const Formulario = () => {
  const {
    detail: data,
    updateData,
    saveData,
    setModule,
    module,
    setToDetail,
    setDetail,
    setToUpdate,
    categoria,
  } = useContext(ArticuloContext);

  const {
    validateInit,
    validate,
    form,
    errors,
    setValidateInit,
    setValidate,
    setForm,
    setErrors,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useForm(initialForm, ArticuloFormValidate.validationsForm);

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setToDetail(id);
      setToUpdate(id);
      setModule("actualizar");
    } else {
      setModule("agregar Articulo");
    }
  }, []);

  useEffect(() => {
    setForm(data);
    setErrors(initialForm);
  }, [data]);

  const handleUpdate = (e) => {
    e.preventDefault();
    let valid = handleSubmit(e);
    if (valid) {
      updateData(form);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    let valid = handleSubmit(e);
    if (valid) {
      saveData(form);
    }
  };

  return (
    <>
      <Header />
      <Container className="mt--7" fluid>
        <Row>
          <div className="col">
            <Card className="shadow">
              <CardHeader className="">
                <div className="align-items-center row">
                  <div className="col-11">
                    <h3 className="mb-0">{module?.toUpperCase()}</h3>
                    <p className="text-sm mb-0">Formulario de Articulos</p>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <Form>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-nombre"
                          >
                            Nombre <span className="text-danger">*</span>
                          </label>
                          <Input
                            className="form-control"
                            id="input-nombre"
                            placeholder=""
                            type="text"
                            name="nombre"
                            required="required"
                            invalid={errors.nombre !== ""}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            defaultValue={data.nombre}
                          />
                          <div className="invalid-feedback">
                            {errors.nombre}
                          </div>
                        </FormGroup>
                      </Col>

                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-cantidad"
                          >
                            cantidad <span className="text-danger">*</span>
                          </label>
                          <Input
                            className="form-control"
                            id="input-cantidad"
                            placeholder=""
                            type="text"
                            name="cantidad"
                            required="required"
                            invalid={errors.cantidad !== ""}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            defaultValue={data.cantidad}
                          />
                          <div className="invalid-feedback">
                            {errors.cantidad}
                          </div>
                        </FormGroup>
                      </Col>

                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-descripcion"
                          >
                            descripcion <span className="text-danger">*</span>
                          </label>
                          <Input
                            className="form-control"
                            id="input-descripcion"
                            placeholder=""
                            type="text"
                            name="descripcion"
                            required="required"
                            invalid={errors.descripcion !== ""}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            defaultValue={data.descripcion}
                          />
                          <div className="invalid-feedback">
                            {errors.descripcion}
                          </div>
                        </FormGroup>
                      </Col>

                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-estado"
                          >
                            estado <span className="text-danger">*</span>
                          </label>
                          <Input
                            className="form-control"
                            id="input-estado"
                            placeholder=""
                            type="text"
                            name="estado"
                            required="required"
                            invalid={errors.estado !== ""}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            defaultValue={data.estado}
                          />
                          <div className="invalid-feedback">
                            {errors.estado}
                          </div>
                        </FormGroup>
                      </Col>

                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-categoria"
                          >
                            categoria <span className="text-danger">*</span>
                          </label>
                          <Input
                            className="form-control"
                            id="input-categoria"
                            placeholder=""
                            type="select"
                            name="categoria"
                            required="required"
                            value={form.categoria}
                            onChange={handleChange}
                            onBlur={handleBlur}
                          >
                            <option value="" hidden></option>
                            {categoria.map((cate) => (
                              <option key={cate.id} value={cate.id}>
                                {cate.text}
                              </option>
                            ))}
                          </Input>
                          <div className="invalid-feedback">
                            {errors.categoria}
                          </div>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row className="col justify-content-end">
                      {module == "actualizar" ? (
                        <Button color="primary" href="" onClick={handleUpdate}>
                          Actualizar
                        </Button>
                      ) : (
                        <Button color="primary" href="" onClick={handleSave}>
                          Guardar
                        </Button>
                      )}
                      <Link
                        className="btn btn-danger"
                        color="default"
                        to={"/admin/categoria"}
                      >
                        Cancelar
                      </Link>
                    </Row>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </div>
        </Row>
      </Container>
    </>
  );
};

export default Formulario;
