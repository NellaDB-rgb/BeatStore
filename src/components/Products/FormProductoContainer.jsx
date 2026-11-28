import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import FormProducto from './FormProducto';

export const FormProductoContainer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    description: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) {
      setForm({ title: '', price: '', category: '', image: '', description: '' });
      return;
    }

    const fetchProduct = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'productos', id));
        if (docSnap.exists()) {
          const data = docSnap.data();
          setForm({
            title: data.title || '',
            price: data.price || '',
            category: data.category || '',
            image: data.image || '',
            description: data.description || ''
          });
        }
      } catch (err) {
        console.error('Error al cargar producto para editar:', err);
        setError('No se pudo cargar el producto.');
      }
    };

    fetchProduct();
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim()) {
      setError('El nombre del producto es obligatorio.');
      return;
    }
    if (Number(form.price) <= 0) {
      setError('El precio debe ser mayor a 0.');
      return;
    }
    if (form.description.trim().length < 10) {
      setError('La descripción debe tener al menos 10 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const productData = {
        title: form.title.trim(),
        price: Number(form.price),
        category: form.category,
        image: form.image.trim(),
        description: form.description.trim()
      };

      if (isEditing) {
        await updateDoc(doc(db, 'productos', id), productData);
      } else {
        await addDoc(collection(db, 'productos'), productData);
        setForm({ title: '', price: '', category: '', image: '', description: '' });
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        if (isEditing) navigate('/productos');
      }, 1500);
    } catch (err) {
      console.error('Error al guardar producto:', err);
      setError('Ocurrió un error al guardar en Firestore.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormProducto
      form={form}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      submitted={submitted}
      isEditing={isEditing}
      loading={loading}
      error={error}
    />
  );
};

export default FormProductoContainer;