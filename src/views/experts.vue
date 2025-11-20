

<template>

  <b-container fluid>

 <br>
       <header style="text-align: center;">
    <h1>EXPERTS</h1>
     
  </header>
    <section class="container mt-5">
  <div class="card" style="background-color:#ECECEC ;">
     
   <div class="card-body" >
      <div class="row">
        <!-- Lista de Experts -->
         <div class="col-md-2" style="text-align: center;">
          </div>
        <div class="col-md-4" style="text-align: center;">
          <h5>Lista de Experts</h5>
          <ul class="list-group mb-3">
            <li class="list-group-item d-flex align-items-center">
              <i class="fas fa-user-md mr-2"></i> Dr° Xavier
              
            </li>
            <li class="list-group-item d-flex align-items-center">
              <i class="fas fa-user-cog mr-2"></i> Eng° Carlos
            </li>
            <li class="list-group-item d-flex align-items-center">
              <i class="fas fa-user-tie mr-2"></i> Dr. Resma
            </li>
          </ul>
         <button class="btn btn-success btn-block" data-toggle="modal" data-target="#modalAdicionarExpert">
  Adicionar Expert
</button>

        </div>

        <!-- Detalhes do Expert -->
        <div class="col-md-4">
          <h5>Detalhes do Expert</h5>
          <img src="#"  width="50" height="50">
          <p><strong>Nome:</strong> Dr° Xavier   </p>
          <p><strong>Especialidade:</strong> Veterinário</p>
          <p><strong>Email:</strong> xavier@gmail.com</p>
          <p><strong>Telefone:</strong> +244 923 99 66 44</p>
          <p><strong>Biografia:</strong> Veterinário a mais de 15 anos</p>
          <button class="btn btn-primary mr-2">Editar</button>
          <button class="btn btn-danger">Eliminar</button>
        </div>
      </div>
    </div>
  </div>
</section>


   <section class="page-section"  >
       
    </section>

    <section class="page-section"  >
       
    </section>
    <!-- Footer -->
    <footer class="footer text-center">
      <div class="container">
        <div class="row">
          <!-- Footer Location -->
          <div class="col-lg-4 mb-5 mb-lg-0">
            <h4 class="text-uppercase mb-4">Criadores</h4>
            <p class="lead mb-0">
              <a href="mailto:ricardo.queiros@gmail.com" target="_blank"
                >Ricardo Queirós</a
              >
              <br /><a href="mailto:filipeportela@iotech.pt" target="_blank"
                >Filipe Portela</a
              >
            </p>
          </div>

          <!-- Footer Social Icons -->
          <div class="col-lg-4 mb-5 mb-lg-0">
            <h4 class="text-uppercase mb-4">PRESENÇA DIGITAL</h4>
            <a class="btn btn-outline-light btn-social mx-1" href="#">
              <i class="fab fa-fw fa-facebook-f"></i>
            </a>
            <a class="btn btn-outline-light btn-social mx-1" href="#">
              <i class="fab fa-fw fa-twitter"></i>
            </a>
            <a class="btn btn-outline-light btn-social mx-1" href="#">
              <i class="fab fa-fw fa-linkedin-in"></i>
            </a>
            <a class="btn btn-outline-light btn-social mx-1" href="#">
              <i class="fab fa-fw fa-dribbble"></i>
            </a>
          </div>

          <!-- Footer About Text -->
          <div class="col-lg-4">
            <h4 class="text-uppercase mb-4">Sobre o Animalec</h4>
            <p class="lead mb-0">
              Animalec usa tema de Bootstrap com licença MIT, gratuito e criado
              por
              <a href="http://startbootstrap.com" target="_blank"
                >StartBootstrap</a
              >.
            </p>
          </div>
        </div>
      </div>
    </footer>
<div class="modal fade" id="modalAdicionarExpert" tabindex="-1" role="dialog" aria-labelledby="modalLabel" aria-hidden="true">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header bg-dark text-white">
        <h5 class="modal-title" id="modalLabel">Adicionar Expert</h5>
        <button type="button" class="close text-white" data-dismiss="modal" aria-label="Fechar">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <form>
        <div class="modal-body">
          <div class="form-group">
            <label for="nome">Nome</label>
            <input type="text" class="form-control" id="nome" placeholder="Introduza o nome">
          </div>
          <div class="form-group">
            <label for="especialidade">Especialidade</label>
            <input type="text" class="form-control" id="especialidade" placeholder="Introduza a especialidade">
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" class="form-control" id="email" placeholder="Introduza o email">
          </div>
          <div class="form-group">
            <label for="telefone">Telefone</label>
            <input type="text" class="form-control" id="telefone" placeholder="Introduza o telefone">
          </div>
          <div class="form-group">
            <label for="biografia">Biografia</label>
            <textarea class="form-control" id="biografia" rows="3" placeholder="Introduza o resumo bibliográfico"></textarea>
          </div>
          <div class="form-group">
            <label for="foto">Foto</label>
            <input type="file" class="form-control-file" id="foto">
          </div>
        </div>

        <div class="modal-footer">
          <button type="submit" class="btn btn-success">Guardar</button>
          <button type="button" class="btn btn-danger" data-dismiss="modal">Cancelar</button>
        </div>
      </form>
    </div>
  </div>
</div>
     
  </b-container>
</template>

<script>
 
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "Home",
  data: function() {
    return {
      name: "ricardo",
      email: "ricardo.queiros@gmail.com",
      subject: "teste",
      message: "isto é um teste!"
    };
  },
  computed: {
    ...mapGetters(["getMessage", "auth/isUserLoggedIn"])
  },
  methods: {
    showRanking() {
      router.push({ name: "ranking" });
    },
    
  },

};
</script>
