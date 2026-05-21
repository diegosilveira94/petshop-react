import { useEffect, useState } from "react";
import { ownersService } from "../../services/resourcesService";
import { Label } from "../../components/UI/Label";
import { Input } from "../../components/UI/Input";
import { Button } from "../../components/UI/Button";
import { Nav } from "../../components/Header/Nav";
const emptyForm = { name: "", document: "", phone: "", email: "", address: "" };
export default function OwnersPage() {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingOwner, setEditingOwner] = useState(null);
  const [detailOwner, setDetailOwner] = useState(null);
  const [message, setMessage] = useState("");
  async function loadOwners() {
    try {
      setLoading(true);
      const data = await ownersService.list();
      setOwners(data);
    } catch (error) {
      setMessage("Erro ao carregar donos.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadOwners();
  }, []);
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }
  function clearForm() {
    setForm(emptyForm);
    setEditingOwner(null);
  }
  async function handleSubmit(event) {
    event.preventDefault();
    if (
      !form.name ||
      !form.document ||
      !form.phone ||
      !form.email ||
      !form.address
    ) {
      setMessage("Preencha todos os campos.");
      return;
    }
    try {
      if (editingOwner) {
        await ownersService.update(editingOwner.id, form);
        setMessage("Dono atualizado com sucesso.");
      } else {
        await ownersService.create(form);
        setMessage("Dono cadastrado com sucesso.");
      }
      clearForm();
      loadOwners();
    } catch (error) {
      setMessage("Erro ao salvar dono.");
    }
  }
  function handleEdit(owner) {
    setEditingOwner(owner);
    setForm({
      name: owner.name || "",
      document: owner.document || "",
      phone: owner.phone || "",
      email: owner.email || "",
      address: owner.address || "",
    });
  }
  async function handleDetails(owner) {
    try {
      const data = await ownersService.getById(owner.id);
      setDetailOwner(data);
    } catch (error) {
      setMessage("Erro ao carregar detalhes.");
    }
  }
  async function handleDelete(owner) {
    const confirmDelete = window.confirm(`Deseja excluir ${owner.name}?`);
    if (!confirmDelete) return;
    try {
      await ownersService.remove(owner.id);
      setMessage("Dono excluído com sucesso.");
      loadOwners();
    } catch (error) {
      setMessage("Erro ao excluir dono.");
    }
  }
  const filteredOwners = owners.filter((owner) => {
    const term = search.toLowerCase();
    return (
      owner.name?.toLowerCase().includes(term) ||
      owner.document?.toLowerCase().includes(term) ||
      owner.phone?.toLowerCase().includes(term) ||
      owner.email?.toLowerCase().includes(term)
    );
  });
  if (loading) {
    return <p>Carregando donos...</p>;
  }
  return (
    <>
      <header>
        <Nav />
      </header>

      <div className="p-4 h-screen bg-gray-50 box-sizing: box-border">
        {" "}
        <div className="mb-5">
          <h1 className="text-4xl font-medium text-[#4E2096]">Donos</h1>{" "}
          <p>Gerencie os responsáveis pelos pets cadastrados.</p>
          {message && <p>{message}</p>} <hr />{" "}
        </div>
        <div className="flex gap-3 w-screen">
          <div className="w-[50%] bg-white p-10 rounded-lg shadow-lg">
            <h2 className="text-2xl font-medium mt-3 mb-3 text-[#4E2096]">
              {editingOwner ? "Editar dono" : "Novo dono"}
            </h2>{" "}
            <form className="mb-5 flex flex-col gap-4 " onSubmit={handleSubmit}>
              {" "}
              <div>
                {" "}
                <Label>Nome</Label> <br />{" "}
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Digite seu nome"
                />{" "}
              </div>{" "}
              <div>
                {" "}
                <Label>Documento</Label> <br />{" "}
                <Input
                  name="document"
                  value={form.document}
                  onChange={handleChange}
                  placeholder="Digite seu documento"
                />{" "}
              </div>{" "}
              <div>
                {" "}
                <Label>Telefone</Label> <br />{" "}
                <Input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Digite seu telefone"
                />{" "}
              </div>{" "}
              <div>
                {" "}
                <Label>Email</Label> <br />{" "}
                <Input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Digite seu e-mail"
                />{" "}
              </div>{" "}
              <div>
                {" "}
                <Label>Endereço</Label> <br />{" "}
                <Input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Digite seu endereço"
                />{" "}
              </div>
              <br />{" "}
              <Button type="submit">
                {" "}
                {editingOwner ? "Salvar alterações" : "Cadastrar dono"}{" "}
              </Button>{" "}
              {editingOwner && (
                <Button type="button" onClick={clearForm}>
                  {" "}
                  Cancelar{" "}
                </Button>
              )}{" "}
            </form>{" "}
            <hr />{" "}
          </div>

          <div className="w-[50%] bg-white p-10 rounded-lg shadow-lg">
            <h2 className="text-2xl font-medium mt-3 mb-9 text-[#4E2096]">
              Lista de donos
            </h2>{" "}
            <Input
              placeholder="Buscar por nome, documento, telefone ou email"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />{" "}
            <br /> <br />{" "}
            {filteredOwners.length === 0 ? (
              <p>Nenhum dono encontrado.</p>
            ) : (
              <table border="1" cellPadding="5">
                {" "}
                <thead>
                  {" "}
                  <tr>
                    {" "}
                    <th>Nome</th> <th>Documento</th> <th>Telefone</th>{" "}
                    <th>Email</th> <th>Ações</th>{" "}
                  </tr>{" "}
                </thead>{" "}
                <tbody>
                  {" "}
                  {filteredOwners.map((owner) => (
                    <tr key={owner.id}>
                      {" "}
                      <td>{owner.name}</td> <td>{owner.document}</td>{" "}
                      <td>{owner.phone}</td> <td>{owner.email}</td>{" "}
                      <td>
                        {" "}
                        <button onClick={() => handleDetails(owner)}>
                          {" "}
                          Detalhes{" "}
                        </button>{" "}
                        <button onClick={() => handleEdit(owner)}>
                          {" "}
                          Editar{" "}
                        </button>
                        Tutorial React - OwnersPage
                        <button onClick={() => handleDelete(owner)}>
                          {" "}
                          Excluir{" "}
                        </button>{" "}
                      </td>{" "}
                    </tr>
                  ))}{" "}
                </tbody>{" "}
              </table>
            )}{" "}
            {detailOwner && (
              <div>
                {" "}
                <hr /> <h2>Detalhes do dono</h2>{" "}
                <p>
                  <strong>Nome:</strong> {detailOwner.name}
                </p>{" "}
                <p>
                  <strong>Documento:</strong> {detailOwner.document}
                </p>{" "}
                <p>
                  <strong>Telefone:</strong> {detailOwner.phone}
                </p>{" "}
                <p>
                  <strong>Email:</strong> {detailOwner.email}
                </p>{" "}
                <p>
                  <strong>Endereço:</strong> {detailOwner.address}
                </p>{" "}
                <h3>Pets vinculados</h3>{" "}
                {detailOwner.pets?.length > 0 ? (
                  <ul>
                    {" "}
                    {detailOwner.pets.map((pet) => (
                      <li key={pet.id}>{pet.name}</li>
                    ))}{" "}
                  </ul>
                ) : (
                  <p>Nenhum pet vinculado.</p>
                )}{" "}
                <button onClick={() => setDetailOwner(null)}>
                  {" "}
                  Fechar detalhes{" "}
                </button>{" "}
              </div>
            )}{" "}
          </div>
        </div>
      </div>
    </>
  );
}
