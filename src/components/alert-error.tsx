import type { Dispatch, SetStateAction } from "react";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "./ui/alert-dialog";

export function AlertError({ isError, setCloseError, errorMessage }:{isError: boolean, errorMessage: string, setCloseError: Dispatch<SetStateAction<boolean>>}) {
  return (
    <AlertDialog open={isError}>
      <AlertDialogContent>
        <AlertDialogTitle>Erro na Conversão</AlertDialogTitle>
        <AlertDialogDescription>
          {errorMessage}
        </AlertDialogDescription>
        <AlertDialogCancel className="bg-red-500 hover:bg-red-700 hover:text-white text-white" onClick={()=> setCloseError(false)}>Fechar</AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  )
}