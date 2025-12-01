import Joi from "joi";

const validateMagnitude = (req, res, next) => {

    const temperatureMagnitudeSchema = Joi.object({
        magnitud: Joi.number().integer()
        .required()
    });

    const { error } = temperatureMagnitudeSchema.validate({ magnitud: req.body.magnitud });

    if (error) {
        return res.status(400).json({
            error: "magnitud inválida"
        });
    }

    next();
};

const validateUnit = (req, res, next) => {

    const temperatureUnitSchema = Joi.object({
        unidad: Joi.string()
            .valid("kelvin", "celsius", "farenheit")
            .required()
    });
    const { error } = temperatureUnitSchema.validate({ unidad: req.body.unidad });
    if (error) {
        return res.status(400).json({
            error: "unidad no válida"
        });
    }
    next();
};

const validateRange = (req, res, next) => {

    const temperatureRangeSchema = Joi.object({
        min: Joi.number().integer().required(),
        max: Joi.number().integer().required()
    });
    const { error, value } = temperatureRangeSchema.validate(req.query);
    if (error) {
        return res.status(400).json({
            error: "datos no válidos",
            details: error.details[0].message
        });
    }
    const min = Number(value.min);
    const max = Number(value.max);
    // Validación extra: min no puede ser mayor a max
    if (min > max) {
        return res.status(400).json({
            error: "rango_invalido",
            message: "El valor 'min' no puede ser mayor que 'max'"
        });
    }
    // Agregar valores convertidos al request
    req.range = { min, max };
    next();
};

export default {
    validateMagnitude,
    validateUnit,
    validateRange
};
