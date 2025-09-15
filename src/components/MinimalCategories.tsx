import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useBudget } from '../context/BudgetContext';
import { Category } from '../types';

interface CategoriesProps {
  navigation?: any;
}

export const MinimalCategories: React.FC<CategoriesProps> = ({ navigation }) => {
  const { state, addCategory, updateCategory, deleteCategory } = useBudget();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('restaurant');
  const [newCategoryColor, setNewCategoryColor] = useState('#6B7280');

  const colors = [
    '#6B7280', '#059669', '#DC2626', '#D97706', '#7C3AED',
    '#DB2777', '#0891B2', '#65A30D', '#EA580C', '#4F46E5'
  ];

  const icons = [
    { name: 'restaurant', label: 'Food' },
    { name: 'shopping-bag', label: 'Shopping' },
    { name: 'card', label: 'Subscription' },
    { name: 'airplane', label: 'Travel' },
    { name: 'car', label: 'Transport' },
    { name: 'home', label: 'Housing' },
    { name: 'medical', label: 'Healthcare' },
    { name: 'game-controller', label: 'Entertainment' },
    { name: 'fitness', label: 'Fitness' },
    { name: 'school', label: 'Education' },
    { name: 'phone', label: 'Utilities' },
    { name: 'gift', label: 'Gifts' },
  ];

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) {
      Alert.alert('Error', 'Please enter a category name');
      return;
    }

    if (state.categories.some(cat => cat.name.toLowerCase() === newCategoryName.toLowerCase())) {
      Alert.alert('Error', 'Category already exists');
      return;
    }

    addCategory({
      name: newCategoryName.trim(),
      icon: newCategoryIcon,
      color: newCategoryColor,
    });

    setNewCategoryName('');
    setNewCategoryIcon('restaurant');
    setNewCategoryColor('#6B7280');
    setShowAddModal(false);
    Alert.alert('Success', 'Category added successfully!');
  };

  const handleUpdateCategory = () => {
    if (!editingCategory || !newCategoryName.trim()) {
      Alert.alert('Error', 'Please enter a category name');
      return;
    }

    updateCategory({
      ...editingCategory,
      name: newCategoryName.trim(),
      icon: newCategoryIcon,
      color: newCategoryColor,
    });

    setEditingCategory(null);
    setNewCategoryName('');
    setNewCategoryIcon('restaurant');
    setNewCategoryColor('#6B7280');
    Alert.alert('Success', 'Category updated successfully!');
  };

  const handleDeleteCategory = (category: Category) => {
    Alert.alert(
      'Delete Category',
      `Are you sure you want to delete "${category.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteCategory(category.id)
        }
      ]
    );
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setNewCategoryName(category.name);
    setNewCategoryIcon(category.icon);
    setNewCategoryColor(category.color);
  };

  const closeModals = () => {
    setShowAddModal(false);
    setEditingCategory(null);
    setNewCategoryName('');
    setNewCategoryIcon('restaurant');
    setNewCategoryColor('#6B7280');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity
          onPress={() => setShowAddModal(true)}
          style={styles.addButton}
        >
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Categories List */}
      <ScrollView style={styles.categoriesList} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesCard}>
          {state.categories.map((category, index) => (
            <View key={category.id}>
              <View style={styles.categoryItem}>
                <View style={styles.categoryInfo}>
                  <View style={[styles.categoryIconContainer, { backgroundColor: category.color }]}>
                    {category.icon === 'restaurant' && <Ionicons name="restaurant" size={20} color="white" />}
                    {category.icon === 'shopping-bag' && <FontAwesome5 name="shopping-bag" size={16} color="white" />}
                    {category.icon === 'card' && <Ionicons name="card" size={20} color="white" />}
                    {category.icon === 'airplane' && <Ionicons name="airplane" size={20} color="white" />}
                    {category.icon === 'car' && <Ionicons name="car" size={20} color="white" />}
                    {category.icon === 'home' && <Ionicons name="home" size={20} color="white" />}
                    {category.icon === 'medical' && <Ionicons name="medical" size={20} color="white" />}
                    {category.icon === 'game-controller' && <Ionicons name="game-controller" size={20} color="white" />}
                    {category.icon === 'fitness' && <Ionicons name="fitness" size={20} color="white" />}
                    {category.icon === 'school' && <Ionicons name="school" size={20} color="white" />}
                    {category.icon === 'phone' && <Ionicons name="phone" size={20} color="white" />}
                    {category.icon === 'gift' && <Ionicons name="gift" size={20} color="white" />}
                  </View>
                  <View style={styles.categoryDetails}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <View style={styles.categoryColorContainer}>
                      <View style={[styles.categoryColorDot, { backgroundColor: category.color }]} />
                      <Text style={styles.categoryColorText}>{category.color}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.categoryActions}>
                  <TouchableOpacity
                    onPress={() => openEditModal(category)}
                    style={styles.editButton}
                  >
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteCategory(category)}
                    style={styles.deleteButton}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {index < state.categories.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add/Edit Category Modal */}
      <Modal
        visible={showAddModal || editingCategory !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModals}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingCategory ? 'Edit Category' : 'Add Category'}
              </Text>
              <TouchableOpacity
                onPress={closeModals}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalBody}>
              {/* Category Name */}
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Category Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={newCategoryName}
                  onChangeText={setNewCategoryName}
                  placeholder="Enter category name"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              {/* Icon Selection */}
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Icon</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.iconContainer}>
                    {icons.map((icon) => (
                      <TouchableOpacity
                        key={icon.name}
                        onPress={() => setNewCategoryIcon(icon.name)}
                        style={[
                          styles.iconOption,
                          newCategoryIcon === icon.name && styles.iconOptionActive
                        ]}
                      >
                        {icon.name === 'restaurant' && <Ionicons name="restaurant" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'shopping-bag' && <FontAwesome5 name="shopping-bag" size={16} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'card' && <Ionicons name="card" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'airplane' && <Ionicons name="airplane" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'car' && <Ionicons name="car" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'home' && <Ionicons name="home" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'medical' && <Ionicons name="medical" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'game-controller' && <Ionicons name="game-controller" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'fitness' && <Ionicons name="fitness" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'school' && <Ionicons name="school" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'phone' && <Ionicons name="phone" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                        {icon.name === 'gift' && <Ionicons name="gift" size={20} color={newCategoryIcon === icon.name ? "#FFFFFF" : "#6B7280"} />}
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>

              {/* Color Selection */}
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Color</Text>
                <View style={styles.colorContainer}>
                  {colors.map((color) => (
                    <TouchableOpacity
                      key={color}
                      onPress={() => setNewCategoryColor(color)}
                      style={[
                        styles.colorOption,
                        { backgroundColor: color },
                        newCategoryColor === color && styles.colorOptionActive
                      ]}
                    />
                  ))}
                </View>
              </View>
            </ScrollView>
            
            <View style={styles.modalFooter}>
              <TouchableOpacity
                onPress={editingCategory ? handleUpdateCategory : handleAddCategory}
                style={styles.submitButton}
              >
                <Text style={styles.submitButtonText}>
                  {editingCategory ? 'Update Category' : 'Add Category'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  categoriesList: {
    flex: 1,
    paddingHorizontal: 24,
  },
  categoriesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  categoryInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  categoryIcon: {
    fontSize: 20,
    fontWeight: '600',
  },
  categoryDetails: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  categoryColorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryColorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  categoryColorText: {
    fontSize: 12,
    color: '#6B7280',
  },
  categoryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
  },
  editButtonText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FEF2F2',
    borderRadius: 6,
  },
  deleteButtonText: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  modalCloseButton: {
    padding: 8,
  },
  modalCloseText: {
    fontSize: 18,
    color: '#6B7280',
  },
  modalBody: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  inputSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  iconOption: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOptionActive: {
    backgroundColor: '#20B2AA',
  },
  iconText: {
    fontSize: 18,
    color: '#6B7280',
  },
  colorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionActive: {
    borderColor: '#111827',
  },
  modalFooter: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  submitButton: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
