<template>
  <q-page class="flex flex-center auth-page bg-light">
    <div class="auth-card">
      <q-card flat bordered class="q-pa-xl auth-card__inner">
        <div class="text-h5 text-center q-mb-xs auth-title">Crea tu cuenta</div>
        <div class="text-subtitle2 text-center q-mb-md text-help">
          Regístrate para acceder a nuestros productos y ofertas.
        </div>
        <q-form @submit.prevent="onSubmit" class="q-gutter-md">
          <div>
            <div class="text-subtitle2 q-mb-xs">Nombre</div>
            <q-input
              v-model="form.name"
              type="text"
              filled
              placeholder="Tu nombre"
              :rules="[rules.required]"
              dense
            >
              <template #prepend>
                <q-icon name="person" />
              </template>
            </q-input>
          </div>
          <div>
            <div class="text-subtitle2 q-mb-xs">Email</div>
            <q-input
              v-model="form.email"
              type="email"
              filled
              placeholder="example@peru.com"
              :rules="[rules.required, rules.email]"
              autofocus
              autocomplete="email"
              dense
            >
              <template #prepend>
                <q-icon name="mail" />
              </template>
            </q-input>
          </div>

          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <div class="text-subtitle2 q-mb-xs">Contraseña</div>
              <q-input
                v-model="form.password"
                :type="showPwd ? 'text' : 'password'"
                filled
                placeholder="Crea una contraseña"
                hint="La contraseña debe tener al menos 8 caracteres."
                persistent-hint
                :rules="[rules.required, rules.minPwd]"
                dense
              >
                <template #prepend>
                  <q-icon name="lock" />
                </template>
                <template #append>
                  <q-icon
                    :name="showPwd ? 'visibility' : 'visibility_off'"
                    class="cursor-pointer"
                    @click="showPwd = !showPwd"
                  />
                </template>
              </q-input>
            </div>
            <div class="col-12 col-md-6">
              <div class="text-subtitle2 q-mb-xs">Confirmación</div>
              <q-input
                v-model="form.confirm"
                :type="showPwd ? 'text' : 'password'"
                filled
                placeholder="Repite tu password"
                :rules="[rules.required, (v) => v === form.password || 'No coincide']"
                dense
              >
                <template #prepend>
                  <q-icon name="lock" />
                </template>
              </q-input>
            </div>
          </div>

          <q-checkbox
            v-model="form.terms"
            :rules="[(v) => v || 'Acepta los términos']"
            label="Acepto términos y condiciones"
            color="primary"
            keep-color
          />

          <q-btn
            label="Crear cuenta"
            type="submit"
            color="primary"
            class="full-width q-mt-sm btn-primary"
            :loading="submitting"
            unelevated
            size="lg"
          />

          <div class="text-center q-mt-md text-secondary-soft">
            <span>¿Ya tienes cuenta?</span>
            <q-btn
              flat
              color="primary"
              class="link-strong"
              label="Inicia sesión"
              :to="{ path: '/login' }"
            />
          </div>
        </q-form>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useQuasar } from 'quasar'
import { signup } from 'src/services/auth'
import { useRouter } from 'vue-router'

const $q = useQuasar()
const router = useRouter()

const showPwd = ref(false)
const form = reactive({ name: '', email: '', password: '', confirm: '', terms: false })
const submitting = ref(false)

const rules = {
  required: (v) => (v !== null && v !== undefined && String(v).trim() !== '') || 'Campo requerido',
  email: (v) => /\S+@\S+\.\S+/.test(v) || 'Email inválido',
  minPwd: (v) => (v && v.length >= 8) || 'Mínimo 8 caracteres',
}

async function onSubmit() {
  try {
    submitting.value = true
    $q.loading.show({ delay: 200 })
    await signup({ name: form.name, email: form.email, password: form.password })
    $q.notify({ type: 'positive', message: 'Cuenta creada. ¡Ahora puedes iniciar sesión!' })
    router.push('/login')
  } catch (err) {
    $q.notify({ type: 'negative', message: err?.message || 'Error al registrarte' })
  } finally {
    submitting.value = false
    $q.loading.hide()
  }
}
</script>

<style scoped>
.auth-card {
  width: 100%;
  max-width: 480px;
  padding: 12px;
}
.auth-card__inner {
  backdrop-filter: blur(8px);
  background: rgba(255, 255, 255, 0.92);
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 10px 30px rgba(2, 6, 23, 0.08);
}
.auth-title {
  font-weight: 700;
}
.text-help {
  color: #6b7280;
}
.text-secondary-soft {
  color: #6b7280;
}
.link-strong {
  color: #1d4ed8;
  text-decoration: underline;
  text-underline-offset: 2px;
  font-weight: 600;
}
.btn-primary {
  border-radius: 8px;
  transition:
    filter 0.2s ease,
    transform 0.05s ease;
}
.btn-primary:hover {
  filter: brightness(1.09);
  box-shadow: 0 6px 18px rgba(29, 78, 216, 0.18);
}
.btn-primary:active {
  transform: translateY(1px);
}
</style>
