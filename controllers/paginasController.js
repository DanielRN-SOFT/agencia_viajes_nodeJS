import { Viaje } from "../models/Viajes.model.js";
import { Testimonial } from "../models/Testimoniales.model.js";

const paginaInicio = async (req, res) => {
  const promiseDB = [];

  promiseDB.push(Viaje.findAll({ limit: 3 }));
  promiseDB.push(Testimonial.findAll({ limit: 3 }));
  try {
    // Consultar tres testimoniales y tres viajes al mismo tiempo
    const resultado = await Promise.all(promiseDB);

    // req = Lo que enviamos : res = Lo que express nos responde
    res.render("inicio", {
      pagina: "inicio",
      clase: "home",
      viajes: resultado[0],
      testimoniales: resultado[1],
    });
  } catch (error) {
    console.log(error);
  }
};

const paginaNosotros = (req, res) => {
  // req = Lo que enviamos : res = Lo que express nos responde
  res.render("nosotros", {
    pagina: "Nosotros",
  });
};

const paginaViajes = async (req, res) => {
  const viajes = await Viaje.findAll();

  res.render("viajes", {
    pagina: "Próximos viajes",
    viajes,
  });
};

const paginaTestimonios = async (req, res) => {
  try {
    const testimoniales = await Testimonial.findAll();
    // req = Lo que enviamos : res = Lo que express nos responde
    res.render("testimonios", {
      pagina: "Testimonios",
      testimoniales,
    });
  } catch (error) {
    console.log(error);
  }
};

const paginaDetalleViaje = async (req, res) => {
  const { slug } = req.params;
  try {
    const viaje = await Viaje.findOne({ where: { slug } });
    res.render("viaje", {
      pagina: "Informacion viaje",
      viaje,
    });
  } catch (error) {
    console.log(error);
  }
};

export {
  paginaInicio,
  paginaNosotros,
  paginaViajes,
  paginaTestimonios,
  paginaDetalleViaje,
};
