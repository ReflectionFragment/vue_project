<template>
  <div class="tree-store-demo">
    <ag-grid-vue style="height: 500px; width: 100%;" class="ag-theme-alpine" :columnDefs="columnDefs" :rowData="rowData"
      :treeData="true" :getDataPath="getDataPath" :groupDefaultExpanded="groupDefaultExpanded"
      :autoGroupColumnDef="autoGroupColumnDef">
    </ag-grid-vue>
  </div>
</template>

<script>
import { AgGridVue } from 'ag-grid-vue3';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
ModuleRegistry.registerModules([AllCommunityModule])
class TreeStore {
  constructor(items) {
    this.items = new Map();
    this.parentToChildren = new Map();
    this.initialize(items);
  }

  initialize(items) {
    for (const item of items) {
      this.addItem(item, false);
    }
  }

  getChildren(id) {
    return this.parentToChildren.get(id) || [];
  }

  getAllChildren(id) {
    const result = [];
    const stack = [...this.getChildren(id)];

    while (stack.length > 0) {
      const current = stack.pop();
      result.push(current);
      stack.push(...this.getChildren(current.id));
    }

    return result;
  }

  getAllParents(id) {
    const result = [];
    let current = this.items.get(id);

    while (current && current.parent !== null) {
      const parent = this.items.get(current.parent);
      if (parent) {
        result.unshift(parent);
        current = parent;
      } else {
        break;
      }
    }

    return result;
  }

  addItem(item, updateStructure = true) {
    this.items.set(item.id, { ...item });

    if (updateStructure) {
      if (item.parent !== null) {
        if (!this.parentToChildren.has(item.parent)) {
          this.parentToChildren.set(item.parent, []);
        }
        this.parentToChildren.get(item.parent).push(item);
      } else {
        if (!this.parentToChildren.has(null)) {
          this.parentToChildren.set(null, []);
        }
        this.parentToChildren.get(null).push(item);
      }
    }
  }

  removeItem(id) {
    const item = this.items.get(id);
    if (!item) return;

    // Remove all children recursively
    const allChildren = this.getAllChildren(id);
    for (const child of allChildren) {
      this.items.delete(child.id);
      this.removeFromParent(child.id, child.parent);
    }

    // Remove the item itself
    this.items.delete(id);
    this.removeFromParent(id, item.parent);
  }

  removeFromParent(id, parentId) {
    if (this.parentToChildren.has(parentId)) {
      const children = this.parentToChildren.get(parentId);
      const index = children.findIndex(child => child.id === id);
      if (index > -1) {
        children.splice(index, 1);
      }
    }
  }

  updateItem(updatedItem) {
    const existingItem = this.items.get(updatedItem.id);
    if (!existingItem) return;

    // If parent changed, need to reorganize
    if (existingItem.parent !== updatedItem.parent) {
      this.removeFromParent(updatedItem.id, existingItem.parent);

      if (updatedItem.parent !== null) {
        if (!this.parentToChildren.has(updatedItem.parent)) {
          this.parentToChildren.set(updatedItem.parent, []);
        }
        this.parentToChildren.get(updatedItem.parent).push(updatedItem);
      } else {
        if (!this.parentToChildren.has(null)) {
          this.parentToChildren.set(null, []);
        }
        this.parentToChildren.get(null).push(updatedItem);
      }
    }

    this.items.set(updatedItem.id, { ...updatedItem });
  }

  getAllItems() {
    return Array.from(this.items.values());
  }

  getItem(id) {
    return this.items.get(id);
  }
}

export default {
  name: 'MyTest',
  components: {
    AgGridVue,
  },
  data() {
    return {
      treeStore: null,
      columnDefs: [
        {
          headerName: '№ п/п',
          valueGetter: 'node.rowIndex + 1',
          width: 80,
          sortable: false,
          filter: false
        },
        {
          headerName: 'Категория',
          field: 'category',
          width: 120,
          filter: true
        },
        {
          headerName: 'ID',
          field: 'id',
          width: 100,
          filter: true
        },
        {
          headerName: 'Parent',
          field: 'parent',
          width: 100,
          filter: true
        },
        {
          headerName: 'Label',
          field: 'label',
          width: 200,
          filter: true
        }
      ],
      rowData: [],
      autoGroupColumnDef: {
        headerName: 'Структура',
        minWidth: 300,
        cellRendererParams: {
          suppressCount: true
        }
      },
      groupDefaultExpanded: 1
    };
  },
  created() {
    const items = [
      { id: 1, parent: null, label: 'Айтем 1' },
      { id: '91064cee', parent: 1, label: 'Айтем 2' },
      { id: 3, parent: 1, label: 'Айтем 3' },
      { id: 4, parent: '91064cee', label: 'Айтем 4' },
      { id: 5, parent: '91064cee', label: 'Айтем 5' },
      { id: 6, parent: '91064cee', label: 'Айтем 6' },
      { id: 7, parent: 4, label: 'Айтем 7' },
      { id: 8, parent: 4, label: 'Айтем 8' }
    ];

    this.treeStore = new TreeStore(items);
    this.prepareRowData();
  },
  methods: {
    prepareRowData() {
      const allItems = this.treeStore.getAllItems();
      this.rowData = allItems.map(item => ({
        ...item,
        category: this.treeStore.getChildren(item.id).length > 0 ? 'Группа' : 'Элемент'
      }));
    },

    getDataPath(data) {
      const path = [];
      let current = data;

      while (current) {
        path.unshift(current.id);
        if (current.parent) {
          current = this.treeStore.getItem(current.parent);
        } else {
          current = null;
        }
      }

      return path;
    },

    // Методы для демонстрации работы с деревом
    addNewItem() {
      const newItem = {
        id: Date.now(),
        parent: null,
        label: 'Новый айтем'
      };
      this.treeStore.addItem(newItem);
      this.prepareRowData();
    },

    removeSelectedItem(id) {
      this.treeStore.removeItem(id);
      this.prepareRowData();
    },

    updateSelectedItem(id, updates) {
      const item = this.treeStore.getItem(id);
      if (item) {
        this.treeStore.updateItem({ ...item, ...updates });
        this.prepareRowData();
      }
    }
  }
};
</script>

<style>
.tree-store-demo {
  height: 100%;
  padding: 20px;
}
</style>