import { Router } from 'express';
import prisma from '../db';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// GET /api/casos - Listar casos del usuario
router.get('/', async (req: AuthRequest, res) => {
  try {
    const casos = await prisma.casos.findMany({
      where: { user_id: req.userId },
      orderBy: { created_at: 'desc' }
    });
    res.json(casos);
  } catch (error) {
    console.error('Error al obtener casos:', error);
    res.status(500).json({ error: 'Error al obtener casos' });
  }
});

// GET /api/casos/:id - Obtener un caso
router.get('/:id', async (req: AuthRequest, res) => {
  try {
    const caso = await prisma.casos.findFirst({
      where: { 
        id: req.params.id,
        user_id: req.userId 
      }
    });
    
    if (!caso) {
      return res.status(404).json({ error: 'Caso no encontrado' });
    }
    
    res.json(caso);
  } catch (error) {
    console.error('Error al obtener caso:', error);
    res.status(500).json({ error: 'Error al obtener caso' });
  }
});

// POST /api/casos - Crear caso
router.post('/', async (req: AuthRequest, res) => {
  try {
    const { title, description, status } = req.body;

    // Validar campos
    if (!title || !description) {
      return res.status(400).json({ error: 'Title y description son requeridos' });
    }

    const caso = await prisma.casos.create({
      data: {
        title,
        description,
        status: status || 'A',
        user_id: req.userId!
      }
    });

    res.status(201).json(caso);
  } catch (error) {
    console.error('Error al crear caso:', error);
    res.status(500).json({ error: 'Error al crear caso' });
  }
});

// PUT /api/casos/:id - Actualizar caso
router.put('/:id', async (req: AuthRequest, res) => {
  try {
    const { title, description, status } = req.body;

    // Verificar que el caso pertenece al usuario
    const existingCaso = await prisma.casos.findFirst({
      where: { 
        id: req.params.id,
        user_id: req.userId 
      }
    });

    if (!existingCaso) {
      return res.status(404).json({ error: 'Caso no encontrado' });
    }

    const caso = await prisma.casos.update({
      where: { id: req.params.id },
      data: { title, description, status }
    });

    res.json(caso);
  } catch (error) {
    console.error('Error al actualizar caso:', error);
    res.status(500).json({ error: 'Error al actualizar caso' });
  }
});

// DELETE /api/casos/:id - Eliminar caso
router.delete('/:id', async (req: AuthRequest, res) => {
  try {
    // Verificar que el caso pertenece al usuario
    const existingCaso = await prisma.casos.findFirst({
      where: { 
        id: req.params.id,
        user_id: req.userId 
      }
    });

    if (!existingCaso) {
      return res.status(404).json({ error: 'Caso no encontrado' });
    }

    await prisma.casos.delete({
      where: { id: req.params.id }
    });

    res.json({ message: 'Caso eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar caso:', error);
    res.status(500).json({ error: 'Error al eliminar caso' });
  }
});

export default router;
