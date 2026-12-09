import express from 'express';
import Paste from '../models/Paste.js';
import { nanoid } from 'nanoid';

const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { message: null, content: '', expire: '', customTitle: '' });
});

router.post('/new', async (req, res) => {
  const { content, expire } = req.body;
  const customTitle = typeof req.body.customTitle === 'string' ? req.body.customTitle.trim() : '';
  const formValues = {
    content: typeof content === 'string' ? content : '',
    expire: typeof expire === 'string' ? expire : '',
    customTitle
  };

  if (typeof content !== 'string' || !content.trim()) {
    return res.status(400).render('index', { message: 'Paste cannot be empty.', ...formValues });
  }

  const customSlug = customTitle
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (customTitle && !customSlug) {
    return res.status(400).render('index', {
      message: 'Custom URL must contain at least one letter or number.',
      ...formValues
    });
  }

  if (customSlug.length > 60) {
    return res.status(400).render('index', {
      message: 'Custom URL must be 60 characters or fewer.',
      ...formValues
    });
  }

  const pasteId = customSlug || nanoid(8);
  let expiresAt = null;
  if (expire) {
    const minutes = parseInt(expire);
    expiresAt = new Date(Date.now() + minutes * 60000);
  }

  const paste = new Paste({ pasteId, content, expiresAt });

  try {
    await paste.save();
  } catch (error) {
    if (customSlug && error.code === 11000 && error.keyPattern && error.keyPattern.pasteId) {
      return res.status(409).render('index', {
        message: 'That custom URL is already in use. Please choose another one.',
        ...formValues
      });
    }

    throw error;
  }

  res.redirect(`/paste/${pasteId}`);
});

router.get('/paste/:id', async (req, res) => {
  const paste = await Paste.findOne({ pasteId: req.params.id });
  if (!paste) {
    return res.status(404).render('notFound', { isExpired: false });
  }

  if (paste.expiresAt && new Date() > paste.expiresAt) {
    return res.status(410).render('notFound', { isExpired: true });
  }

  res.render('paste', { paste });
});

router.post('/delete/:id', async (req, res) => {
  await Paste.deleteOne({ pasteId: req.params.id });
  res.redirect('/');
});

export default router;
