import { useState } from "react";
import { useStudents, useAddStudent, useDeleteStudent, useStudentStats } from "@/hooks/use-students";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/hooks/use-language";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

const translations = {
  uz: {
    title: "Hisobot",
    subtitle: "Oquvchilar va to'lovlar",
    addStudent: "Oquvchi qo'shish",
    firstName: "Ismi",
    lastName: "Familiyasi",
    patronymic: "Ochestva",
    birthDate: "Tugilgan sanasi",
    amountPaid: "To'langan summa ($)",
    monthsPaid: "Necha oyga to'langan",
    submit: "Qo'shish",
    cancel: "Bekor qilish",
    delete: "O'chirish",
    deleteConfirm: "Aniq o'chirasizmi?",
    deleteMessage: "Bu oquvchini o'chirish mutlaqdir. Buni qaytara olmaysiz.",
    confirm: "Ha, o'chirish",
    decline: "Bekor qilish",
    statistics: "Statistika",
    totalAmount: "Jami to'langan pul",
    totalMonths: "Jami oylar",
    totalStudents: "Jami oquvchilar",
    no: "Yo'q",
    students: "Oquvchilar",
    details: "Ma'lumotlar",
  },
  ru: {
    title: "Отчет",
    subtitle: "Студенты и платежи",
    addStudent: "Добавить студента",
    firstName: "Имя",
    lastName: "Фамилия",
    patronymic: "Отчество",
    birthDate: "Дата рождения",
    amountPaid: "Сумма оплаты ($)",
    monthsPaid: "Количество месяцев",
    submit: "Добавить",
    cancel: "Отмена",
    delete: "Удалить",
    deleteConfirm: "Вы уверены?",
    deleteMessage: "Это действие удалит студента. Отменить нельзя.",
    confirm: "Да, удалить",
    decline: "Отмена",
    statistics: "Статистика",
    totalAmount: "Всего оплачено",
    totalMonths: "Всего месяцев",
    totalStudents: "Всего студентов",
    no: "Нет",
    students: "Студенты",
    details: "Детали",
  },
  en: {
    title: "Report",
    subtitle: "Students and Payments",
    addStudent: "Add Student",
    firstName: "First Name",
    lastName: "Last Name",
    patronymic: "Patronymic",
    birthDate: "Birth Date",
    amountPaid: "Amount Paid ($)",
    monthsPaid: "Months Paid",
    submit: "Add",
    cancel: "Cancel",
    delete: "Delete",
    deleteConfirm: "Are you sure?",
    deleteMessage: "This will delete the student. This cannot be undone.",
    confirm: "Yes, delete",
    decline: "Cancel",
    statistics: "Statistics",
    totalAmount: "Total Amount Paid",
    totalMonths: "Total Months",
    totalStudents: "Total Students",
    no: "No",
    students: "Students",
    details: "Details",
  },
};

interface StudentForm {
  firstName: string;
  lastName: string;
  patronymic: string;
  birthDate: string;
  amountPaid: string;
  monthsPaid: string;
}

export function Report() {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations];
  
  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const { data: stats = { totalAmount: 0, totalMonths: 0, studentCount: 0 }, isLoading: statsLoading } = useStudentStats();
  const addMutation = useAddStudent();
  const deleteMutation = useDeleteStudent();
  
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [form, setForm] = useState<StudentForm>({
    firstName: "",
    lastName: "",
    patronymic: "",
    birthDate: "",
    amountPaid: "",
    monthsPaid: "",
  });

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!form.firstName.trim() || !form.lastName.trim() || !form.patronymic.trim() || !form.birthDate || !form.amountPaid || !form.monthsPaid) {
      console.error("All fields are required");
      return;
    }

    const amountPaid = parseInt(form.amountPaid, 10);
    const monthsPaid = parseInt(form.monthsPaid, 10);

    if (isNaN(amountPaid) || isNaN(monthsPaid) || amountPaid < 0 || monthsPaid < 0) {
      console.error("Invalid amount or months");
      return;
    }

    try {
      await addMutation.mutateAsync({
        firstName: form.firstName,
        lastName: form.lastName,
        patronymic: form.patronymic,
        birthDate: form.birthDate,
        amountPaid: amountPaid,
        monthsPaid: monthsPaid,
      });
      setForm({
        firstName: "",
        lastName: "",
        patronymic: "",
        birthDate: "",
        amountPaid: "",
        monthsPaid: "",
      });
      setOpen(false);
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (deleteId) {
      try {
        await deleteMutation.mutateAsync(deleteId);
        setDeleteId(null);
      } catch (error) {
        console.error("Error deleting student:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">{t.title}</h1>
          <p className="text-lg text-slate-600">{t.subtitle}</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-white shadow-md hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">{t.totalAmount}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-600">${stats.totalAmount}</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-md hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">{t.totalMonths}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.totalMonths}</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-md hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">{t.totalStudents}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{stats.studentCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Students Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{t.students}</h2>
              <p className="text-slate-600">{t.subtitle}</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <Plus className="w-4 h-4" />
                  {t.addStudent}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>{t.addStudent}</DialogTitle>
                  <DialogDescription>{t.subtitle}</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddStudent} className="space-y-4">
                  <div>
                    <Label htmlFor="firstName">{t.firstName}</Label>
                    <Input
                      id="firstName"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">{t.lastName}</Label>
                    <Input
                      id="lastName"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="patronymic">{t.patronymic}</Label>
                    <Input
                      id="patronymic"
                      value={form.patronymic}
                      onChange={(e) => setForm({ ...form, patronymic: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="birthDate">{t.birthDate}</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={form.birthDate}
                      onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="amountPaid">{t.amountPaid}</Label>
                    <Input
                      id="amountPaid"
                      type="number"
                      min="0"
                      value={form.amountPaid}
                      onChange={(e) => setForm({ ...form, amountPaid: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="monthsPaid">{t.monthsPaid}</Label>
                    <Select
                      value={form.monthsPaid}
                      onValueChange={(value) => setForm({ ...form, monthsPaid: value })}
                    >
                      <SelectTrigger id="monthsPaid" className="mt-1">
                        <SelectValue placeholder="Select months" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 {t.totalMonths}</SelectItem>
                        <SelectItem value="3">3 {t.totalMonths}</SelectItem>
                        <SelectItem value="6">6 {t.totalMonths}</SelectItem>
                        <SelectItem value="12">12 {t.totalMonths}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button
                      type="submit"
                      disabled={addMutation.isPending}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {addMutation.isPending ? "..." : t.submit}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setOpen(false)}
                      className="flex-1"
                    >
                      {t.cancel}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Students List */}
          <div className="space-y-3">
            {studentsLoading ? (
              <div className="text-center py-12 text-slate-500">{t.no}</div>
            ) : students.length === 0 ? (
              <div className="text-center py-12 text-slate-500">{t.no}</div>
            ) : (
              students.map((student) => (
                <Card key={student.id} className="bg-white shadow-sm hover:shadow-md transition">
                  <div
                    className="p-4 cursor-pointer flex justify-between items-center"
                    onClick={() => setExpandedId(expandedId === student.id ? null : student.id)}
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {student.firstName} {student.lastName}
                      </h3>
                      <p className="text-sm text-slate-600">
                        ${student.amountPaid} • {student.monthsPaid} {t.totalMonths}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(student.id);
                        }}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      {expandedId === student.id ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {expandedId === student.id && (
                    <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-600 font-medium uppercase">{t.patronymic}</p>
                          <p className="text-sm text-slate-900">{student.patronymic}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600 font-medium uppercase">{t.birthDate}</p>
                          <p className="text-sm text-slate-900">{student.birthDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600 font-medium uppercase">{t.amountPaid}</p>
                          <p className="text-sm font-bold text-emerald-600">${student.amountPaid}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600 font-medium uppercase">{t.monthsPaid}</p>
                          <p className="text-sm font-bold text-blue-600">{student.monthsPaid}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.deleteConfirm}</AlertDialogTitle>
            <AlertDialogDescription>{t.deleteMessage}</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-2">
            <AlertDialogCancel className="flex-1">{t.decline}</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              {t.confirm}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default Report;
