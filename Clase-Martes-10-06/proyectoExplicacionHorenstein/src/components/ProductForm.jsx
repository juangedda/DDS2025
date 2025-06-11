import React from "react";
import { useForm } from "react-hook-form";

function ProductForm({ onSubmit, onClose }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const internalSubmit = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.35)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSubmit(internalSubmit)}>
            <div className="modal-header">
              <h5 className="modal-title">Agregar Producto</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  {...register("name", { required: "El nombre es obligatorio" })}
                />
                {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
              </div>
              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <input
                  className={`form-control ${errors.description ? "is-invalid" : ""}`}
                  {...register("description", { required: "La descripción es obligatoria" })}
                />
                {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
              </div>
              <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                  type="number"
                  step="0.01"
                  className={`form-control ${errors.price ? "is-invalid" : ""}`}
                  {...register("price", {
                    required: "El precio es obligatorio",
                    min: { value: 0, message: "El precio debe ser mayor o igual a 0" }
                  })}
                />
                {errors.price && <div className="invalid-feedback">{errors.price.message}</div>}
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-success">
                Agregar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductForm;