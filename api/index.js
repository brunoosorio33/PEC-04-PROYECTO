
export default function handler(req, res) {
  return res.status(200).json({
    mensaje: "NUEVO BACKEND DE VERCEL ACTIVO",
    ruta: req.url,
    metodo: req.method
  });
}
