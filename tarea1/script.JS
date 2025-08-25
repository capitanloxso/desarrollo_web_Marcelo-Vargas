// Definiciones iniciales.

let tablavisible = true;
let region_comuna = {
    "regiones": [
        {
        "numero": 1, "nombre": "Región de Tarapacá",
        "comunas": [{"id": 10301, "nombre": "Camiña"}, {"id": 10302, "nombre": "Huara"}, {"id": 10303, "nombre": "Pozo Almonte"}, {"id": 10304, "nombre": "Iquique"}, {"id": 10305, "nombre": "Pica"}, {"id": 10306, "nombre": "Colchane"}, {"id": 10307, "nombre": "Alto Hospicio"}]
        },
        {
        "numero": 2, "nombre": "Región de Antofagasta",
        "comunas": [{"id": 20101, "nombre": "Tocopilla"}, {"id": 20102, "nombre": "Maria Elena"}, {"id": 20201, "nombre": "Ollague"}, {"id": 20202, "nombre": "Calama"}, {"id": 20203, "nombre": "San Pedro Atacama"}, {"id": 20301, "nombre": "Sierra Gorda"}, {"id": 20302, "nombre": "Mejillones"}, {"id": 20303, "nombre": "Antofagasta"}, {"id": 20304, "nombre": "Taltal"}]
        },
        {
        "numero": 3, "nombre": "Región de Atacama",
        "comunas": [{"id": 30101, "nombre": "Diego de Almagro"}, {"id": 30102, "nombre": "Chañaral"}, {"id": 30201, "nombre": "Caldera"}, {"id": 30202, "nombre": "Copiapo"}, {"id": 30203, "nombre": "Tierra Amarilla"}, {"id": 30301, "nombre": "Huasco"}, {"id": 30302, "nombre": "Freirina"}, {"id": 30303, "nombre": "Vallenar"}, {"id": 30304, "nombre": "Alto del Carmen"}]
        },
        {
        "numero": 4, "nombre": "Región de Coquimbo",
        "comunas": [{"id": 40101, "nombre": "La Higuera"}, {"id": 40102, "nombre": "La Serena"}, {"id": 40103, "nombre": "Vicuña"}, {"id": 40104, "nombre": "Paihuano"}, {"id": 40105, "nombre": "Coquimbo"}, {"id": 40106, "nombre": "Andacollo"}, {"id": 40201, "nombre": "Rio Hurtado"}, {"id": 40202, "nombre": "Ovalle"}, {"id": 40203, "nombre": "Monte Patria"}, {"id": 40204, "nombre": "Punitaqui"}, {"id": 40205, "nombre": "Combarbala"}, {"id": 40301, "nombre": "Mincha"}, {"id": 40302, "nombre": "Illapel"}, {"id": 40303, "nombre": "Salamanca"}, {"id": 40304, "nombre": "Los Vilos"}]
        },
        {
        "numero": 5, "nombre": "Región de Valparaíso",
        "comunas": [{"id": 50101, "nombre": "Petorca"}, {"id": 50102, "nombre": "Cabildo"}, {"id": 50103, "nombre": "Papudo"}, {"id": 50104, "nombre": "La Ligua"}, {"id": 50105, "nombre": "Zapallar"}, {"id": 50201, "nombre": "Putaendo"}, {"id": 50202, "nombre": "Santa Maria"}, {"id": 50203, "nombre": "San Felipe"}, {"id": 50204, "nombre": "Pencahue"}, {"id": 50205, "nombre": "Catemu"}, {"id": 50206, "nombre": "Llay Llay"}, {"id": 50301, "nombre": "Nogales"}, {"id": 50302, "nombre": "La Calera"}, {"id": 50303, "nombre": "Hijuelas"}, {"id": 50304, "nombre": "La Cruz"}, {"id": 50305, "nombre": "Quillota"}, {"id": 50306, "nombre": "Olmue"}, {"id": 50307, "nombre": "Limache"}, {"id": 50401, "nombre": "Los Andes"}, {"id": 50402, "nombre": "Rinconada"}, {"id": 50403, "nombre": "Calle Larga"}, {"id": 50404, "nombre": "San Esteban"}, {"id": 50501, "nombre": "Puchuncavi"}, {"id": 50502, "nombre": "Quintero"}, {"id": 50503, "nombre": "Viña del Mar"}, {"id": 50504, "nombre": "Villa Alemana"}, {"id": 50505, "nombre": "Quilpue"}, {"id": 50506, "nombre": "Valparaiso"}, {"id": 50507, "nombre": "Juan Fernandez"}, {"id": 50508, "nombre": "Casablanca"}, {"id": 50509, "nombre": "Concon"}, {"id": 50601, "nombre": "Isla de Pascua"}, {"id": 50701, "nombre": "Algarrobo"}, {"id": 50702, "nombre": "El Quisco"}, {"id": 50703, "nombre": "El Tabo"}, {"id": 50704, "nombre": "Cartagena"}, {"id": 50705, "nombre": "San Antonio"}, {"id": 50706, "nombre": "Santo Domingo"}]
        },
        {
        "numero": 6, "nombre": "Región del Libertador Bernardo Ohiggins",
        "comunas": [{"id": 60101, "nombre": "Mostazal"}, {"id": 60102, "nombre": "Codegua"}, {"id": 60103, "nombre": "Graneros"}, {"id": 60104, "nombre": "Machali"}, {"id": 60105, "nombre": "Rancagua"}, {"id": 60106, "nombre": "Olivar"}, {"id": 60107, "nombre": "Doñihue"}, {"id": 60108, "nombre": "Requinoa"}, {"id": 60109, "nombre": "Coinco"}, {"id": 60110, "nombre": "Coltauco"}, {"id": 60111, "nombre": "Quinta Tilcoco"}, {"id": 60112, "nombre": "Las Cabras"}, {"id": 60113, "nombre": "Rengo"}, {"id": 60114, "nombre": "Peumo"}, {"id": 60115, "nombre": "Pichidegua"}, {"id": 60116, "nombre": "Malloa"}, {"id": 60117, "nombre": "San Vicente"}, {"id": 60201, "nombre": "Navidad"}, {"id": 60202, "nombre": "La Estrella"}, {"id": 60203, "nombre": "Marchigue"}, {"id": 60204, "nombre": "Pichilemu"}, {"id": 60205, "nombre": "Litueche"}, {"id": 60206, "nombre": "Paredones"}, {"id": 60301, "nombre": "San Fernando"}, {"id": 60302, "nombre": "Peralillo"}, {"id": 60303, "nombre": "Placilla"}, {"id": 60304, "nombre": "Chimbarongo"}, {"id": 60305, "nombre": "Palmilla"}, {"id": 60306, "nombre": "Nancagua"}, {"id": 60307, "nombre": "Santa Cruz"}, {"id": 60308, "nombre": "Pumanque"}, {"id": 60309, "nombre": "Chepica"}, {"id": 60310, "nombre": "Lolol"}]
        },
        {
        "numero": 7, "nombre": "Región del Maule",
        "comunas": [{"id": 70101, "nombre": "Teno"}, {"id": 70102, "nombre": "Romeral"}, {"id": 70103, "nombre": "Rauco"}, {"id": 70104, "nombre": "Curico"}, {"id": 70105, "nombre": "Sagrada Familia"}, {"id": 70106, "nombre": "Hualañe"}, {"id": 70107, "nombre": "Vichuquen"}, {"id": 70108, "nombre": "Molina"}, {"id": 70109, "nombre": "Licanten"}, {"id": 70201, "nombre": "Rio Claro"}, {"id": 70202, "nombre": "Curepto"}, {"id": 70203, "nombre": "Pelarco"}, {"id": 70204, "nombre": "Talca"}, {"id": 70205, "nombre": "Pencahue"}, {"id": 70206, "nombre": "San Clemente"}, {"id": 70207, "nombre": "Constitucion"}, {"id": 70208, "nombre": "Maule"}, {"id": 70209, "nombre": "Empedrado"}, {"id": 70210, "nombre": "San Rafael"}, {"id": 70301, "nombre": "San Javier"}, {"id": 70302, "nombre": "Colbun"}, {"id": 70303, "nombre": "Villa Alegre"}, {"id": 70304, "nombre": "Yerbas Buenas"}, {"id": 70305, "nombre": "Linares"}, {"id": 70306, "nombre": "Longavi"}, {"id": 70307, "nombre": "Retiro"}, {"id": 70308, "nombre": "Parral"}, {"id": 70401, "nombre": "Chanco"}, {"id": 70402, "nombre": "Pelluhue"}, {"id": 70403, "nombre": "Cauquenes"}]
        },
        {
        "numero": 8, "nombre": "Región del Biobío",
        "comunas": [{"id": 80201, "nombre": "Tome"}, {"id": 80202, "nombre": "Florida"}, {"id": 80203, "nombre": "Penco"}, {"id": 80204, "nombre": "Talcahuano"}, {"id": 80205, "nombre": "Concepcion"}, {"id": 80206, "nombre": "Hualqui"}, {"id": 80207, "nombre": "Coronel"}, {"id": 80208, "nombre": "Lota"}, {"id": 80209, "nombre": "Santa Juana"}, {"id": 80210, "nombre": "Chiguayante"}, {"id": 80211, "nombre": "San Pedro de la Paz"}, {"id": 80212, "nombre": "Hualpen"}, {"id": 80301, "nombre": "Cabrero"}, {"id": 80302, "nombre": "Yumbel"}, {"id": 80303, "nombre": "Tucapel"}, {"id": 80304, "nombre": "Antuco"}, {"id": 80305, "nombre": "San Rosendo"}, {"id": 80306, "nombre": "Laja"}, {"id": 80307, "nombre": "Quilleco"}, {"id": 80308, "nombre": "Los Angeles"}, {"id": 80309, "nombre": "Nacimiento"}, {"id": 80310, "nombre": "Negrete"}, {"id": 80311, "nombre": "Santa Barbara"}, {"id": 80312, "nombre": "Quilaco"}, {"id": 80313, "nombre": "Mulchen"}, {"id": 80314, "nombre": "Alto Bio Bio"}, {"id": 80401, "nombre": "Arauco"}, {"id": 80402, "nombre": "Curanilahue"}, {"id": 80403, "nombre": "Los Alamos"}, {"id": 80404, "nombre": "Lebu"}, {"id": 80405, "nombre": "Cañete"}, {"id": 80406, "nombre": "Contulmo"}, {"id": 80407, "nombre": "Tirua"}]
        },
        {
        "numero": 9, "nombre": "Región de La Araucanía",
        "comunas": [{"id": 90101, "nombre": "Renaico"}, {"id": 90102, "nombre": "Angol"}, {"id": 90103, "nombre": "Collipulli"}, {"id": 90104, "nombre": "Los Sauces"}, {"id": 90105, "nombre": "Puren"}, {"id": 90106, "nombre": "Ercilla"}, {"id": 90107, "nombre": "Lumaco"}, {"id": 90108, "nombre": "Victoria"}, {"id": 90109, "nombre": "Traiguen"}, {"id": 90110, "nombre": "Curacautin"}, {"id": 90111, "nombre": "Lonquimay"}, {"id": 90201, "nombre": "Perquenco"}, {"id": 90202, "nombre": "Galvarino"}, {"id": 90203, "nombre": "Lautaro"}, {"id": 90204, "nombre": "Vilcun"}, {"id": 90205, "nombre": "Temuco"}, {"id": 90206, "nombre": "Carahue"}, {"id": 90207, "nombre": "Melipeuco"}, {"id": 90208, "nombre": "Nueva Imperial"}, {"id": 90209, "nombre": "Puerto Saavedra"}, {"id": 90210, "nombre": "Cunco"}, {"id": 90211, "nombre": "Freire"}, {"id": 90212, "nombre": "Pitrufquen"}, {"id": 90213, "nombre": "Teodoro Schmidt"}, {"id": 90214, "nombre": "Gorbea"}, {"id": 90215, "nombre": "Pucon"}, {"id": 90216, "nombre": "Villarrica"}, {"id": 90217, "nombre": "Tolten"}, {"id": 90218, "nombre": "Curarrehue"}, {"id": 90219, "nombre": "Loncoche"}, {"id": 90220, "nombre": "Padre Las Casas"}, {"id": 90221, "nombre": "Cholchol"}]
        },
        {
        "numero": 10, "nombre": "Región de Los Lagos",
        "comunas": [{"id": 100201, "nombre": "San Pablo"}, {"id": 100202, "nombre": "San Juan"}, {"id": 100203, "nombre": "Osorno"}, {"id": 100204, "nombre": "Puyehue"}, {"id": 100205, "nombre": "Rio Negro"}, {"id": 100206, "nombre": "Purranque"}, {"id": 100207, "nombre": "Puerto Octay"}, {"id": 100301, "nombre": "Frutillar"}, {"id": 100302, "nombre": "Fresia"}, {"id": 100303, "nombre": "Llanquihue"}, {"id": 100304, "nombre": "Puerto Varas"}, {"id": 100305, "nombre": "Los Muermos"}, {"id": 100306, "nombre": "Puerto Montt"}, {"id": 100307, "nombre": "Maullin"}, {"id": 100308, "nombre": "Calbuco"}, {"id": 100309, "nombre": "Cochamo"}, {"id": 100401, "nombre": "Ancud"}, {"id": 100402, "nombre": "Quemchi"}, {"id": 100403, "nombre": "Dalcahue"}, {"id": 100404, "nombre": "Curaco de Velez"}, {"id": 100405, "nombre": "Castro"}, {"id": 100406, "nombre": "Chonchi"}, {"id": 100407, "nombre": "Queilen"}, {"id": 100408, "nombre": "Quellon"}, {"id": 100409, "nombre": "Quinchao"}, {"id": 100410, "nombre": "Puqueldon"}, {"id": 100501, "nombre": "Chaiten"}, {"id": 100502, "nombre": "Futaleufu"}, {"id": 100503, "nombre": "Palena"}, {"id": 100504, "nombre": "Hualaihue"}]
        },
        {
        "numero": 11, "nombre": "Región Aisén del General Carlos Ibáñez del Campo",
        "comunas": [{"id": 110101, "nombre": "Guaitecas"}, {"id": 110102, "nombre": "Cisnes"}, {"id": 110103, "nombre": "Aysen"}, {"id": 110201, "nombre": "Coyhaique"}, {"id": 110202, "nombre": "Lago Verde"}, {"id": 110301, "nombre": "Rio Ibañez"}, {"id": 110302, "nombre": "Chile Chico"}, {"id": 110401, "nombre": "Cochrane"}, {"id": 110402, "nombre": "Tortel"}, {"id": 110403, "nombre": "O'Higins"}]
        },
        {
        "numero": 12, "nombre": "Región de Magallanes y la Antártica Chilena",
        "comunas": [{"id": 120101, "nombre": "Torres del Paine"}, {"id": 120102, "nombre": "Puerto Natales"}, {"id": 120201, "nombre": "Laguna Blanca"}, {"id": 120202, "nombre": "San Gregorio"}, {"id": 120203, "nombre": "Rio Verde"}, {"id": 120204, "nombre": "Punta Arenas"}, {"id": 120301, "nombre": "Porvenir"}, {"id": 120302, "nombre": "Primavera"}, {"id": 120303, "nombre": "Timaukel"}, {"id": 120401, "nombre": "Antartica"}]
        },
        {
        "numero": 13, "nombre": "Región Metropolitana de Santiago",
        "comunas": [{"id": 130101, "nombre": "Tiltil"}, {"id": 130102, "nombre": "Colina"}, {"id": 130103, "nombre": "Lampa"}, {"id": 130201, "nombre": "Conchali"}, {"id": 130202, "nombre": "Quilicura"}, {"id": 130203, "nombre": "Renca"}, {"id": 130204, "nombre": "Las Condes"}, {"id": 130205, "nombre": "Pudahuel"}, {"id": 130206, "nombre": "Quinta Normal"}, {"id": 130207, "nombre": "Providencia"}, {"id": 130208, "nombre": "Santiago"}, {"id": 130209, "nombre": "La Reina"}, {"id": 130210, "nombre": "Ñuñoa"}, {"id": 130211, "nombre": "San Miguel"}, {"id": 130212, "nombre": "Maipu"}, {"id": 130213, "nombre": "La Cisterna"}, {"id": 130214, "nombre": "La Florida"}, {"id": 130215, "nombre": "La Granja"}, {"id": 130216, "nombre": "Independencia"}, {"id": 130217, "nombre": "Huechuraba"}, {"id": 130218, "nombre": "Recoleta"}, {"id": 130219, "nombre": "Vitacura"}, {"id": 130220, "nombre": "Lo Barrenechea"}, {"id": 130221, "nombre": "Macul"}, {"id": 130222, "nombre": "Peñalolen"}, {"id": 130223, "nombre": "San Joaquin"}, {"id": 130224, "nombre": "La Pintana"}, {"id": 130225, "nombre": "San Ramon"}, {"id": 130226, "nombre": "El Bosque"}, {"id": 130227, "nombre": "Pedro Aguirre Cerda"}, {"id": 130228, "nombre": "Lo Espejo"}, {"id": 130229, "nombre": "Estacion Central"}, {"id": 130230, "nombre": "Cerrillos"}, {"id": 130231, "nombre": "Lo Prado"}, {"id": 130232, "nombre": "Cerro Navia"}, {"id": 130301, "nombre": "San Jose de Maipo"}, {"id": 130302, "nombre": "Puente Alto"}, {"id": 130303, "nombre": "Pirque"}, {"id": 130401, "nombre": "San Bernardo"}, {"id": 130402, "nombre": "Calera de Tango"}, {"id": 130403, "nombre": "Buin"}, {"id": 130404, "nombre": "Paine"}, {"id": 130501, "nombre": "Peñaflor"}, {"id": 130502, "nombre": "Talagante"}, {"id": 130503, "nombre": "El Monte"}, {"id": 130504, "nombre": "Isla de Maipo"}, {"id": 130601, "nombre": "Curacavi"}, {"id": 130602, "nombre": "Maria Pinto"}, {"id": 130603, "nombre": "Melipilla"}, {"id": 130604, "nombre": "San Pedro"}, {"id": 130605, "nombre": "Alhue"}, {"id": 130606, "nombre": "Padre Hurtado"}]
        },
        {
        "numero": 14, "nombre": "Región de Los Ríos",
        "comunas": [{"id": 100101, "nombre": "Lanco"}, {"id": 100102, "nombre": "Mariquina"}, {"id": 100103, "nombre": "Panguipulli"}, {"id": 100104, "nombre": "Mafil"}, {"id": 100105, "nombre": "Valdivia"}, {"id": 100106, "nombre": "Los Lagos"}, {"id": 100107, "nombre": "Corral"}, {"id": 100108, "nombre": "Paillaco"}, {"id": 100109, "nombre": "Futrono"}, {"id": 100110, "nombre": "Lago Ranco"}, {"id": 100111, "nombre": "La Union"}, {"id": 100112, "nombre": "Rio Bueno"}]
        },
        {
        "numero": 15, "nombre": "Región Arica y Parinacota",
        "comunas": [{"id": 10101, "nombre": "Gral. Lagos"}, {"id": 10102, "nombre": "Putre"}, {"id": 10201, "nombre": "Arica"}, {"id": 10202, "nombre": "Camarones"}]
        },
        {
        "numero": 16, "nombre": "Región del Ñuble",
        "comunas": [{"id": 80101, "nombre": "Cobquecura"}, {"id": 80102, "nombre": "Ñiquen"}, {"id": 80103, "nombre": "San Fabian"}, {"id": 80104, "nombre": "San Carlos"}, {"id": 80105, "nombre": "Quirihue"}, {"id": 80106, "nombre": "Ninhue"}, {"id": 80107, "nombre": "Trehuaco"}, {"id": 80108, "nombre": "San Nicolas"}, {"id": 80109, "nombre": "Coihueco"}, {"id": 80110, "nombre": "Chillan"}, {"id": 80111, "nombre": "Portezuelo"}, {"id": 80112, "nombre": "Pinto"}, {"id": 80113, "nombre": "Coelemu"}, {"id": 80114, "nombre": "Bulnes"}, {"id": 80115, "nombre": "San Ignacio"}, {"id": 80116, "nombre": "Ranquil"}, {"id": 80117, "nombre": "Quillon"}, {"id": 80118, "nombre": "El Carmen"}, {"id": 80119, "nombre": "Pemuco"}, {"id": 80120, "nombre": "Yungay"}, {"id": 80121, "nombre": "Chillan Viejo"}]
        }
    ]
};

const boton1 = document.querySelector("#boton1");
const boton2 = document.querySelector("#boton2");
const boton3 = document.querySelector("#boton3");
const boton4 = document.querySelector("#boton4");
const boton5 = document.querySelector("#boton5");
const Bienvenido = document.querySelector("#Bienvenido");
const graficos = document.querySelector("#graficos");
const tabla = document.querySelector("#tabla");
const agregar_aviso_adopcion = document.querySelector("#agregar_aviso_adopcion");
const tabla2 = document.querySelector("#tabla2"); 
const filas = tabla2.querySelectorAll("tr:not(:first-child)"); // Dado que no tiene sentido seleccionar la cabeza
const parrafo = document.querySelector("#info");
const aviso = document.querySelector("#aviso");
const contenedorFotos = document.querySelector("#contenedorFotos");
const botonAgregarFoto = document.querySelector("#agregarFoto");
const region = document.querySelector("#region");
const comuna = document.querySelector("#comuna");
const img1 = document.querySelector("#g1");
const img2 = document.querySelector("#g2");
const img3 = document.querySelector("#g3");
const img4 = document.querySelector("#p1");
const img5 = document.querySelector("#p2");


// Para la region y comuna en el form.
region.addEventListener("change", () => {
    comuna.innerHTML = '<option value="">Seleccione una comuna</option>';
    const regionSeleccionada = region_comuna.regiones.find(r => 
        r.nombre.includes(region.options[region.selectedIndex].text)
    );

    if (regionSeleccionada) {
        regionSeleccionada.comunas.forEach(c => {
            const option = document.createElement("option");
            option.value = c.id;
            option.textContent = c.nombre;
            comuna.appendChild(option);
        });
    }
});

// Seccion que se ocupa de la logica de lista de adopcion. 
filas.forEach((fila, index) => {
    fila.addEventListener("click", () => {
        tabla2.style.display = "none"
        boton2.style.display = "none"
        let imgAmpliada = false // para controlar el agrandamiento de la imagen.

        if (index === 0) {
            parrafo.innerText = "¿Donde? \n Región: Metropolitana de Santiago \n Comuna: Providencia \n Sector: Centro \n\n ¿Contacto de esta publicación? \n Nombre: María Pérez \n Email: maria.perez.ejemplo@mail.com \n Número de celular: +56948231579 \n Contactar por: Teléfono \n\n ¿Qué mascota ofrece en adopción? \n Tipo: Gato \n Cantidad: 1 \n Edad: 8 \n Unidad de medida: Meses \n Fecha disponible para entrega: 15/08/2025 \n" 
            aviso.style.display = "block"
            img1.style.display = "block"
            img1.addEventListener("click", () => {
                if (!imgAmpliada) {
                    img1.width = 800;
                    img1.height = 600;
                    imgAmpliada = true;
                } else {
                    img1.width = 320;
                    img1.height = 240;
                    imgAmpliada = false;
                }
            });

        }
        if (index === 1) {
            parrafo.innerText =  "¿Donde? \n Región: Metropolitana de Santiago \n Comuna: Ñuñoa \n Sector: Oriente \n\n ¿Contacto de esta publicación? \n Nombre: Juan Soto \n Email: juan.soto88@mail.cl \n Número de celular: +56973502641 \n Contactar por: WhatsApp \n\n ¿Qué mascota ofrece en adopción? \n Tipo: Gato \n Cantidad: 1 \n Edad: 3 \n Unidad de medida: Meses \n Fecha disponible para entrega: 30/08/2025"
            aviso.style.display = "block"
            img2.style.display = "block"
            img2.addEventListener("click", () => {
                if (!imgAmpliada) {
                    img2.width = 800;
                    img2.height = 600;
                    imgAmpliada = true;
                } else {
                    img2.width = 320;
                    img2.height = 240;
                    imgAmpliada = false;
                }
            });
        }        
        if (index === 2) {
            parrafo.innerText = "¿Donde? \n Región: Metropolitana de Santiago \n Comuna: La Reina \n Sector: Oriente \n\n ¿Contacto de esta publicación? \n Nombre: Catalina Rojas \n Email: cata.rojas.vet@gmail.com \n Número de celular: +56921984736 \n Contactar por: Email \n\n ¿Qué mascota ofrece en adopción? \n Tipo: Perro \n Cantidad: 1 \n Edad: 2 \n Unidad de medida: Años \n Fecha disponible para entrega: 10/08/2025"
            aviso.style.display = "block"
            img4.style.display = "block"
            img4.addEventListener("click", () => {
                if (!imgAmpliada) {
                    img4.width = 800;
                    img4.height = 600;
                    imgAmpliada = true;
                } else {
                    img4.width = 320;
                    img4.height = 240;
                    imgAmpliada = false;
                }
            });
        }
        if (index === 3) {
            parrafo.innerText = "¿Donde? \n Región: Metropolitana de Santiago \n Comuna: Puente Alto \n Sector: Sur \n\n ¿Contacto de esta publicación? \n Nombre: Fernando Castillo \n Email: f.castillo.familia@hotmail.com \n Número de celular: +56965490213 \n Contactar por: Llamada telefónica \n\n ¿Qué mascota ofrece en adopción? \n Tipo: Perro \n Cantidad: 1 \n Edad: 3 \n Unidad de medida: Años \n Fecha disponible para entrega: 25/08/2025"
            aviso.style.display = "block"
            img5.style.display = "block"
            img5.addEventListener("click", () => {
                if (!imgAmpliada) {
                    img5.width = 800;
                    img5.height = 600;
                    imgAmpliada = true;
                } else {
                    img5.width = 320;
                    img5.height = 240;
                    imgAmpliada = false;
                }
            });
        }
        if (index === 4) {
            parrafo.innerText = "¿Donde? \n Región: Metropolitana de Santiago \n Comuna: Las Condes \n Sector: Norte \n\n ¿Contacto de esta publicación? \n Nombre: Isabel Morales \n Email: isa.morales@outlook.com \n Número de celular: +56987143025 \n Contactar por: Ambos (Email y Teléfono) \n\n ¿Qué mascota ofrece en adopción? \n Tipo: Gato \n Cantidad: 1 \n Edad: 1 \n Unidad de medida: Año \n Fecha disponible para entrega: 06/08/2025"
            aviso.style.display = "block"
            img3.style.display = "block"
            img3.addEventListener("click", () => {
                if (!imgAmpliada) {
                    img3.width = 800;
                    img3.height = 600;
                    imgAmpliada = true;
                } else {
                    img3.width = 320;
                    img3.height = 240;
                    imgAmpliada = false;
                }
            });
        }

        boton4.style.display = "block"   //  boton volver al listado
        boton4.style.display = "inline-block"

        boton5.style.display = "block" // boton volver al inicio
        boton5.style.display = "inline-block"

    });
});







// Para el boton de agregar fotos.

botonAgregarFoto.addEventListener("click", () => {
    const totalInputs = contenedorFotos.querySelectorAll("input[type=file]").length + 1; 
    if(totalInputs >= 5) {
        alert("No puedes agregar más de 5 fotos");
        return;
    }

    const nuevoInput = document.createElement("input");
    nuevoInput.type = "file";
    nuevoInput.name = "fotos";
    nuevoInput.accept = "image/*";
    contenedorFotos.appendChild(nuevoInput);
});

// Seccion de la confirmacion de las validaciones

agregar_aviso_adopcion.addEventListener("submit", function (event) {
    event.preventDefault(); 
    // Acontinuación todas las validaciones solicitadas.
    let valido = true;
    let mensajes = [];

    // Region (la variable la definí arriba porque la necesitaba de forma global)
    if (region === "") {
        valido = false;
        mensajes.push("Debes seleccionar una Región.");
    }
    // Comuna (la variable la definí arriba porque la necesitaba de forma global)
    const comuna = document.getElementById("comuna").value;
    if (comuna === "") {
        valido = false;
        mensajes.push("Debes seleccionar una Comuna.");
    }
    // Sector
    const sector = document.getElementById("sector").value.trim();
    if (sector === "") {
        valido = false;
        mensajes.push("Debes ingresar un Sector.");
    }

    // Nombre
    const nombre = document.getElementById("nombre_contacto").value.trim();
    if (nombre.length < 3) {
        valido = false;
        mensajes.push("El nombre debe tener al menos 3 caracteres.");
    }

    // Email
    const email = document.getElementById("email").value.trim();
    if (!email.includes("@")) {
        valido = false;
        mensajes.push("El correo no es válido.");
    }

    // Celular
    const celular = document.getElementById("celular").value.trim();
    const regexCel = /^\+569\d{8}$/;
    if (!regexCel.test(celular)) {
        valido = false;
        mensajes.push("El celular debe tener el formato +56912345678");
    }

    // tipo 
    const tipo = document.getElementById("tipo").value;
    if (tipo === "") {
        valido = false;
        mensajes.push("Debes seleccionar un tipo.");

    }

    // Cantidad
    const cantidad = parseInt(document.getElementById("cantidad").value);
    if (isNaN(cantidad) || cantidad < 1) {
        valido = false;
        mensajes.push("La cantidad debe ser al menos 1.");
    }    

    // Edad
    const edad = parseInt(document.getElementById("edad").value);
    if (isNaN(edad) || edad <= 0) {
        valido = false;
        mensajes.push("La edad debe ser un número mayor que 0.");
    }

    // unidad de medida edad 
    const unidad = document.getElementById("unidad").value;
    if (unidad === "") {
        valido = false;
        mensajes.push("Debes seleccionar una unidad.");

    }    

    // fecha  disponible para la entrega
    const fechaValor = document.getElementById("fecha_disponible").value;
    if (!fechaValor) {
        valido = false;
        mensajes.push("Debes seleccionar una fecha disponible para entrega."); 
    }   

    // Fotos
    const fotosOriginal = document.getElementById("fotos");
    const fotosDinamicas = contenedorFotos.querySelectorAll("input[type=file]");
    let totalFotos = fotosOriginal.files.length;
    fotosDinamicas.forEach(f => totalFotos += f.files.length);

    if(totalFotos < 1 || totalFotos > 5){
        valido = false;
        mensajes.push("Debes subir entre 1 y 5 fotos.");
    }


    // Si hay errores -> no enviar
    if (!valido) {
        alert("Corrige los siguientes errores:\n\n" + mensajes.join("\n"));
        return;
    }

    // Confirmación antes de enviar
    let seguro = confirm("¿Estás seguro de enviar este aviso de adopción?");
    if (seguro) {
        alert("Hemos recibido la información de adopción, ¡gracias y suerte!");
        agregar_aviso_adopcion.style.display = "none";
        agregar_aviso_adopcion.reset()
        document.getElementById("tabla").style.display = "table";
        boton1.innerText = "Agregar aviso de adopción";
        tablavisible = true;
    } else {    
        alert("Envío cancelado");
    }
});



// logica de botones

boton1.onclick = portada;
boton2.onclick = lista_de_adopciones;
boton3.onclick = estadistica;
boton4.onclick = volver_al_listado_de_adopciones;
boton5.onclick = volver_a_la_portada;


// Funciones

function portada(){
    if (tablavisible){
        tabla.style.display = "none";
        boton1.innerText = "Volver al inicio"
        tablavisible = false;
        agregar_aviso_adopcion.style.display = "block";
        Bienvenido.innerText = ""
        boton2.style.display = "none"
        boton3.style.display = "none"
    } else {
        volver_a_la_portada();
    }
    
} 

function lista_de_adopciones(){
    if (tablavisible){
        tabla.style.display = "none";
        boton2.innerText = "Volver al inicio"
        tablavisible = false;
        tabla2.style.display = "table";
        Bienvenido.innerText = ""
        boton1.style.display = "none"
        boton3.style.display = "none"
        desaparecer_fotos();
    } else {
        volver_a_la_portada();
    }
    
} 

function estadistica(){
    if (tablavisible){
        tabla.style.display = "none";
        boton3.innerText = "Volver al inicio"
        tablavisible = false;
        Bienvenido.innerText = ""
        boton1.style.display = "none"
        boton2.style.display = "none"
        graficos.style.display = "block"

    } else {
        volver_a_la_portada();
    }    
} 


function volver_a_la_portada(){
    tablavisible = true;
    Bienvenido.innerText = "Bienvenido."
    tabla.style.display = "table";
    boton1.innerText = "Agregar aviso de adopción"
    boton2.innerText = "Listado de adopciones" 
    boton3.innerText = "Estadisticas"
    boton1.style.display = "inline-block"
    boton2.style.display = "inline-block"
    boton3.style.display = "inline-block"
    boton4.style.display = "none"
    boton5.style.display = "none"
    agregar_aviso_adopcion.style.display = "none"  
    graficos.style.display = "none"
    tabla2.style.display = "none"
    parrafo.innerText = ""
    aviso.style.display = "none"
    desaparecer_fotos();   
} 

function desaparecer_fotos(){
    img1.style.display = "none" // Referente a la foto de mas informacion
    img2.style.display = "none"
    img3.style.display = "none"
    img4.style.display = "none"
    img5.style.display = "none"
} 


function volver_al_listado_de_adopciones(){
    aviso.style.display = "none"
    volver_a_la_portada(); // Las siguientes 2 lineas es para por asi decirlo fuera de camara volver al inicio y rapidamente poner lista de adiociones esto es para mantener la logica y los textos aparezcan como deben especialmente los de mayor informacion al apretar la tabla.
    lista_de_adopciones();
} 
