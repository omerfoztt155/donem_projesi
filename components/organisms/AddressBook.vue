<script setup lang="ts">
import type { Address, SavedAddress } from '~/types/order'

const { addresses, load, save, remove } = useAddresses()
const toast = useToast()

const loading = ref(true)
const loadError = ref('')
const saving = ref(false)
/** null: pencere kapalı; 'new': yeni adres; diğer: düzenlenen adres */
const editing = ref<SavedAddress | 'new' | null>(null)
const deleting = ref<SavedAddress | null>(null)

const editingAddress = computed(() =>
  editing.value && editing.value !== 'new' ? editing.value : null,
)

async function refresh() {
  loading.value = true
  loadError.value = ''
  const result = await load(true)
  loading.value = false
  if (result.error !== null) loadError.value = result.error
}

async function submit(address: Address) {
  saving.value = true
  const result = await save(address, editingAddress.value?.id)
  saving.value = false
  if (result.error !== null) return toast.show(result.error, 'danger')
  toast.show(editingAddress.value ? 'Adres güncellendi.' : 'Adres eklendi.')
  editing.value = null
}

async function confirmDelete() {
  if (!deleting.value) return
  const result = await remove(deleting.value.id)
  deleting.value = null
  toast.show(result.error ?? 'Adres silindi.', result.error ? 'danger' : 'success')
}

onMounted(refresh)
</script>

<template>
  <div class="space-y-5">
    <div v-if="loading" class="grid gap-4 sm:grid-cols-2">
      <BaseSkeleton v-for="n in 2" :key="n" class="h-36 w-full" />
    </div>
    <LoadError v-else-if="loadError" :message="loadError" @action="refresh" />
    <EmptyState
      v-else-if="addresses.length === 0"
      icon="bag"
      title="Kayıtlı adresin yok"
      text="Adres eklersen ödeme adımında tek tıkla seçebilirsin."
    >
      <BaseButton @click="editing = 'new'">Adres ekle</BaseButton>
    </EmptyState>
    <template v-else>
      <ul class="grid gap-4 sm:grid-cols-2">
        <li v-for="address in addresses" :key="address.id">
          <AddressCard :address="address">
            <template #actions>
              <span class="flex gap-3 text-sm">
                <button
                  type="button"
                  class="underline"
                  :aria-label="`Düzenle: ${address.title}`"
                  @click="editing = address"
                >
                  Düzenle
                </button>
                <button
                  type="button"
                  class="text-danger underline"
                  :aria-label="`Sil: ${address.title}`"
                  @click="deleting = address"
                >
                  Sil
                </button>
              </span>
            </template>
          </AddressCard>
        </li>
      </ul>
      <BaseButton variant="secondary" @click="editing = 'new'">
        <BaseIcon name="plus" class="size-5" /> Yeni adres ekle
      </BaseButton>
    </template>

    <ModalDialog
      :open="editing !== null"
      :title="editingAddress ? 'Adresi düzenle' : 'Yeni adres'"
      @close="editing = null"
    >
      <!-- key: her açılışta form seçilen adresle yeniden başlar -->
      <AddressForm
        v-if="editing !== null"
        :key="editingAddress?.id ?? 'new'"
        :initial="editingAddress"
        :loading="saving"
        @submit="submit"
      >
        <template #actions>
          <BaseButton variant="secondary" @click="editing = null">Vazgeç</BaseButton>
        </template>
      </AddressForm>
    </ModalDialog>

    <ModalDialog :open="deleting !== null" title="Adresi sil" @close="deleting = null">
      <p class="mb-5">
        <strong>{{ deleting?.title }}</strong> adresini silmek istediğine emin misin?
      </p>
      <div class="flex gap-3">
        <BaseButton variant="accent" @click="confirmDelete">Sil</BaseButton>
        <BaseButton variant="secondary" @click="deleting = null">Vazgeç</BaseButton>
      </div>
    </ModalDialog>
  </div>
</template>
