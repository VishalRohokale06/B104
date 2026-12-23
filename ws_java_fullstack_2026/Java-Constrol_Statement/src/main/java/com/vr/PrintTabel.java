package com.vr;

import java.util.Scanner;

public class PrintTabel {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("Enter num to print tabel :");
        int num = sc.nextInt();

        for(int i=1;i<=10;i++){
            System.out.println(num+" * "+i+" = "+ num*i);
        }
    }
}
