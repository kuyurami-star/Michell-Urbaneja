const elNombre = document.getElementById('Name');
const elIntro = document.getElementById('Intro');
const elMeta = document.getElementById('Goal');

const listaF = document.getElementById('ListFortalezas');
const listaO = document.getElementById('ListOportunidades');
const ListaD = document.getElementById('ListDebilidades');
const ListaA = document.getElementById('userName');

const elUniContainer = document.getElementById('');
const boton = document.getElementById('btnActualizar');

function cargarPerfil(){
    const Datos= {
        nombre: `Michell De Los Angeles Urbaneja Vazquez`,
        introduccion: `Estudiante dedicada de 16 años apasionada por la música, idiomas y robotica. Interesada en estudiar Ingenieria electronica o electrica`,
        meta: "seguir haciendo proyectos",
        fortalezas: ["Disciplina, Creatividad, Iniciativa, Empatia, Pensamiento Logico  "],
        oportunidades: ["Gran cantidad de universidades en la zona que ofrecen mi carrera deseada, Posible acta convenio en la UDO, Apoyo Familiar"],
        debilidades: ["Pereza"],
        amenazas:["La infraestructura de la UDO en los salones de ingenieria electrica esta bastante deteriodada"],
        universidades:["USB, PSM, UDO"],

    };


elNombre.innerText = Datos.nombre;
elIntro.innerText = Datos.introduccion;
elMeta.innerText= Datos.meta;


llenarLista(Datos.fortalezas, listaF);
llenarLista(Datos.oportunidades, listaO);
llenarLista(Datos.debilidades, listaD);
llenarLista(Datos.amenazas, listaA);


const llenarLista = (array,element)= {

}
}