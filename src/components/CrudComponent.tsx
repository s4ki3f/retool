import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { DashboardItem } from '../types';
import { useAuth } from '../context/AuthContext';

interface CrudComponentProps {
  isPublicView?: boolean;
}

export function CrudComponent({ isPublicView = false }: CrudComponentProps) {
  const { user } = useAuth();
  const [items, setItems] = useState<DashboardItem[]>([]);
  const [editingItem, setEditingItem] = useState<DashboardItem | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    value: '',
    category: ''
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockItems: DashboardItem[] = [
      {
        id: '1',
        title: 'Total Revenue',
        description: 'Monthly revenue summary',
        value: '$25,000',
        category: 'Finance',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        createdBy: 'admin'
      },
      {
        id: '2',
        title: 'Active Users',
        description: 'Current active user count',
        value: 1250,
        category: 'Analytics',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        createdBy: 'admin'
      }
    ];
    setItems(mockItems);
  }, []);

  const handleCreate = () => {
    if (!user) return;
    
    const newItem: DashboardItem = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      value: formData.value,
      category: formData.category,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: user.username
    };
    
    setItems([...items, newItem]);
    setFormData({ title: '', description: '', value: '', category: '' });
    setShowCreateForm(false);
  };

  const handleUpdate = () => {
    if (!editingItem || !user) return;
    
    const updatedItems = items.map(item =>
      item.id === editingItem.id
        ? { ...editingItem, updatedAt: new Date() }
        : item
    );
    
    setItems(updatedItems);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (!user) return;
    setItems(items.filter(item => item.id !== id));
  };

  const startEditing = (item: DashboardItem) => {
    setEditingItem({ ...item });
  };

  const cancelEdit = () => {
    setEditingItem(null);
  };

  const canModify = user && !isPublicView;

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h2>Dashboard Items</h2>
        {canModify && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="create-btn"
            type="button"
          >
            <Plus size={16} />
            Add New Item
          </button>
        )}
      </div>

      {showCreateForm && canModify && (
        <div className="create-form">
          <h3>Create New Item</h3>
          <div className="form-row">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            />
          </div>
          <input
            type="text"
            placeholder="Value"
            value={formData.value}
            onChange={(e) => setFormData({...formData, value: e.target.value})}
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            rows={3}
          />
          <div className="form-actions">
            <button onClick={handleCreate} className="save-btn" type="button">
              <Save size={16} />
              Create
            </button>
            <button 
              onClick={() => setShowCreateForm(false)} 
              className="cancel-btn"
              type="button"
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="items-grid">
        {items.map(item => (
          <div key={item.id} className="item-card">
            {editingItem?.id === item.id ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({...editingItem, title: e.target.value})}
                />
                <input
                  type="text"
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                />
                <input
                  type="text"
                  value={editingItem.value.toString()}
                  onChange={(e) => setEditingItem({...editingItem, value: e.target.value})}
                />
                <textarea
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                  rows={2}
                />
                <div className="edit-actions">
                  <button onClick={handleUpdate} className="save-btn" type="button">
                    <Save size={14} />
                  </button>
                  <button onClick={cancelEdit} className="cancel-btn" type="button">
                    <X size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="item-header">
                  <h4>{item.title}</h4>
                  <span className="category-badge">{item.category}</span>
                </div>
                <div className="item-value">{item.value}</div>
                <p className="item-description">{item.description}</p>
                <div className="item-meta">
                  <small>Created by: {item.createdBy}</small>
                  <small>Updated: {item.updatedAt.toLocaleDateString()}</small>
                </div>
                {canModify && (
                  <div className="item-actions">
                    <button 
                      onClick={() => startEditing(item)} 
                      className="edit-btn"
                      type="button"
                    >
                      <Edit size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="delete-btn"
                      type="button"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="empty-state">
          <p>No dashboard items found.</p>
          {canModify && <p>Create your first item to get started!</p>}
        </div>
      )}
    </div>
  );
}